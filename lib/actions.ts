import type { SequenceElement } from "./types";

export type UpdateSequenceElementAction = {
  type: "UPDATE_SEQUENCE_ELEMENT";
  payload: {
    index: number;
    sequenceElement: Partial<SequenceElement>;
  };
};

export type AddSequenceElementAction = {
  type: "ADD_SEQUENCE_ELEMENT";
  payload: SequenceElement;
};

export type RemoveSequenceElementAction = {
  type: "REMOVE_SEQUENCE_ELEMENT";
  payload: {
    index: number;
  };
};

export type ResetSequenceAction = {
  type: "RESET_SEQUENCE";
};

export type AppAction =
  | UpdateSequenceElementAction
  | AddSequenceElementAction
  | RemoveSequenceElementAction
  | ResetSequenceAction;

export type AppDispatch = React.Dispatch<AppAction>;

// Action creators (optional but helpful)
export const updateSequenceElement = (
  index: number,
  sequenceElement: Partial<SequenceElement>
): UpdateSequenceElementAction => ({
  type: "UPDATE_SEQUENCE_ELEMENT",
  payload: { index, sequenceElement },
});

export const addSequenceElement = (
  element: SequenceElement
): AddSequenceElementAction => ({
  type: "ADD_SEQUENCE_ELEMENT",
  payload: element,
});

export const removeSequenceElement = (
  index: number
): RemoveSequenceElementAction => ({
  type: "REMOVE_SEQUENCE_ELEMENT",
  payload: { index },
});

export const resetSequence = (): ResetSequenceAction => ({
  type: "RESET_SEQUENCE",
});