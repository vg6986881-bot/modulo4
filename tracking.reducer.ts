
import { createReducer, on } from '@ngrx/store';
import * as actions from './tracking.actions';

export interface TrackingState {
  counts: { [key: string]: number };
}

export const initialState: TrackingState = { counts: {} };

export const trackingReducer = createReducer(
  initialState,
  on(actions.trackClick, (state, { tag }) => ({
    ...state,
    counts: {
      ...state.counts,
      [tag]: (state.counts[tag] || 0) + 1
    }
  }))
);
