
import { trackingReducer, initialState } from './tracking.reducer';
import { trackClick } from './tracking.actions';

describe('trackingReducer', () => {
  it('should increment tag count', () => {
    const state = trackingReducer(initialState, trackClick({ tag: 'btn' }));
    expect(state.counts['btn']).toBe(1);
  });
});
