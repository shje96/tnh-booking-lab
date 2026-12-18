import { decideCancel } from '../src/reservations/cancel-policy';

const NOW = new Date('2026-12-18T09:00:00+09:00');

describe('decideCancel 변이 보강', () => {
  it('진료 시각이 하루 넘게 지난 BOOKED 예약은 PAST_APPOINTMENT로 거절한다 (근거: messages.ts errors.PAST_APPOINTMENT 「이미 지난 예약입니다.」)', () => {
    const d = decideCancel({ slot: '2026-12-17T08:00', status: 'BOOKED' }, NOW);
    expect(d).toEqual({ allowed: false, reason: 'PAST_APPOINTMENT' });
  });

  it('진료 12시간 전 BOOKED 예약은 TOO_LATE로 거절한다 (근거: messages.ts cancelGuide 「예약은 진료 24시간 전까지만 취소할 수 있습니다.」, errors.TOO_LATE 「취소 가능 시간이 지났습니다.」)', () => {
    const d = decideCancel({ slot: '2026-12-18T21:00', status: 'BOOKED' }, NOW);
    expect(d).toEqual({ allowed: false, reason: 'TOO_LATE' });
  });
});
