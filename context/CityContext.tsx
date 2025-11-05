import React, { createContext, useState, useContext, ReactNode } from 'react';

interface CityContextProps {
  city: string;
  setCity: (c: string) => void;
}

const CityContext = createContext<CityContextProps | undefined>(undefined);

export const CityProvider = ({ children }: { children: ReactNode }) => {
  const [city, setCity] = useState('Vannes');

  return (
    <CityContext.Provider value={{ city, setCity }}>
      {children}
    </CityContext.Provider>
  );
};

export const useCity = () => {
  const context = useContext(CityContext);
  if (!context) throw new Error('useCity must be used within a CityProvider');
  return context;
};
