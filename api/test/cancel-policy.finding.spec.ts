import { decideCancel } from '../src/reservations/cancel-policy';

const NOW = new Date('2026-12-18T09:00:00+09:00');

describe('decideCancel 문서와 코드의 차이', () => {
  it('진료까지 정확히 24시간 남은 BOOKED 예약은 취소할 수 있다 (근거: messages.ts cancelGuide 「예약은 진료 24시간 전까지만 취소할 수 있습니다.」)', () => {
    expect(decideCancel({ slot: '2026-12-19T09:00', status: 'BOOKED' }, NOW)).toEqual({ allowed: true });
  });
});
