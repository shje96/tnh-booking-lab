import { decideCancel } from '../src/reservations/cancel-policy';

const NOW = new Date('2026-12-18T09:00:00+09:00');

describe('decideCancel 수용 기준 (ISSUE-101)', () => {
  it('[AC-1] 정확히 3시간 남은 BOOKED 예약은 취소할 수 있다', () => {
    expect(decideCancel({ slot: '2026-12-18T12:00', status: 'BOOKED' }, NOW)).toEqual({ allowed: true });
  });

  it('[AC-2] 2시간 59분 남은 BOOKED 예약은 TOO_LATE로 거절한다', () => {
    const d = decideCancel({ slot: '2026-12-18T11:59', status: 'BOOKED' }, NOW);
    expect(d).toEqual({ allowed: false, reason: 'TOO_LATE' });
  });

  it('[AC-3] 1시간 지난 BOOKED 예약은 PAST_APPOINTMENT로 거절한다', () => {
    const d = decideCancel({ slot: '2026-12-18T08:00', status: 'BOOKED' }, NOW);
    expect(d).toEqual({ allowed: false, reason: 'PAST_APPOINTMENT' });
  });

  it('[AC-4] 시간이 충분히 남은 CANCELLED 예약은 ALREADY_CANCELLED로 거절한다', () => {
    const d = decideCancel({ slot: '2026-12-20T09:00', status: 'CANCELLED' }, NOW);
    expect(d).toEqual({ allowed: false, reason: 'ALREADY_CANCELLED' });
  });

  it('[AC-5] 시간이 충분히 남은 COMPLETED 예약은 NOT_CANCELLABLE_STATUS로 거절한다', () => {
    const d = decideCancel({ slot: '2026-12-20T09:00', status: 'COMPLETED' }, NOW);
    expect(d).toEqual({ allowed: false, reason: 'NOT_CANCELLABLE_STATUS' });
  });

  it('[AC-5] 시간이 충분히 남은 NO_SHOW 예약은 NOT_CANCELLABLE_STATUS로 거절한다', () => {
    const d = decideCancel({ slot: '2026-12-20T09:00', status: 'NO_SHOW' }, NOW);
    expect(d).toEqual({ allowed: false, reason: 'NOT_CANCELLABLE_STATUS' });
  });

  it('[AC-5] 이미 지난 COMPLETED 예약도 PAST_APPOINTMENT가 아니라 NOT_CANCELLABLE_STATUS로 거절한다', () => {
    const d = decideCancel({ slot: '2026-12-18T08:00', status: 'COMPLETED' }, NOW);
    expect(d).toEqual({ allowed: false, reason: 'NOT_CANCELLABLE_STATUS' });
  });
});
