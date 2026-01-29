import { createContext, useContext } from 'react';

const NightModeContext = createContext({ isNight: false, setIsNight: () => {} });

export const NightModeProvider = NightModeContext.Provider;
export const useNightMode = () => useContext(NightModeContext);
