
import { ActionReducerMap } from '@ngrx/store';
import { trackingReducer, TrackingState } from './tracking.reducer';

export interface AppState {
  tracking: TrackingState;
}

export const reducers: ActionReducerMap<AppState> = {
  tracking: trackingReducer
};
