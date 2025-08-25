import * as React from "react";
import type { SequenceElement } from "./types";
import type { AppAction, AppDispatch } from "./actions";

type ContextType = {
  sequence: SequenceElement[];
};

const Context = React.createContext<ContextType | null>(null);

const AppDispatchContext = React.createContext<AppDispatch | null>(null);

function Reducer(
  state: ContextType,
  action: AppAction
): ContextType {
  switch (action.type) {
    case "UPDATE_SEQUENCE_ELEMENT": {
      const { index, sequenceElement } = action.payload;
      const oldSequenceElement = state.sequence[index];
      const newSequence = [...state.sequence];
      newSequence[index] = { ...oldSequenceElement, ...sequenceElement };
      return { ...state, sequence: newSequence };
    }
    case "ADD_SEQUENCE_ELEMENT": {
      const newElement = action.payload;
      const newSequence = [...state.sequence, newElement];
      newSequence[newSequence.length - 1].index = newSequence.length - 1;
      return { ...state, sequence: newSequence };
    }
    case "REMOVE_SEQUENCE_ELEMENT": {
      const { index } = action.payload;
      const newSequence = state.sequence.filter((_, i) => i !== index);
      return { ...state, sequence: newSequence };
    }
    case "RESET_SEQUENCE": {
      return { ...state, sequence: [] };
    }
    default:
      throw Error("Unknown action type");
  }
}

const initialState: ContextType = {
  sequence: [],
};

export function useAppState() {
  const context = React.useContext(Context);
  if (!context) {
    throw new Error("useAppState must be used within a ContextProvider");
  }
  return context;
}

export function useAppDispatch() {
  const context = React.useContext(AppDispatchContext);
  if (!context) {
    throw new Error("useAppDispatch must be used within a ContextProvider");
  }
  return context;
}

export function ContextProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const [state, dispatch] = React.useReducer(Reducer, initialState);


  return (
    <Context value={state}>
      <AppDispatchContext value={dispatch}>
        {children}
      </AppDispatchContext>
    </Context>
  );
}
