import * as React from "react";

type ContextType = {
  message: string;
};

const Context = React.createContext<ContextType | null>(null);

const AppDispatchContext = React.createContext<React.Dispatch<any> | null>(null);

function Reducer(
  state: ContextType,
  action: { type: string; payload?: any }
): ContextType {
  switch (action.type) {
    case "UPDATE_MESSAGE":
      return { ...state, message: action.payload };
    default:
      return state;
  }
}

const initialState: ContextType = {
  message: "Hello, World!",
};

export function useAppContext() {
  const context = React.useContext(Context);
  if (!context) {
    throw new Error("useAppContext must be used within a ContextProvider");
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
