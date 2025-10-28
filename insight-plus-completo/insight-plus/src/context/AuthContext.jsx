import React, { createContext, useContext, useState, useEffect } from 'react';

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [leads, setLeads] = useState([]);
  const [isLoading, setIsLoading] = useState(true);

  // Carrega dados do localStorage ao inicializar
  useEffect(() => {
    const savedUser = localStorage.getItem('insight-plus-user');
    const savedLeads = localStorage.getItem('insight-plus-leads');
    
    if (savedUser) {
      setUser(JSON.parse(savedUser));
    }
    
    if (savedLeads) {
      setLeads(JSON.parse(savedLeads));
    }
    
    setIsLoading(false);
  }, []);

  const login = (name, email) => {
    const isAdmin = email.toLowerCase().trim() === 'contato@roneranderson.com.br';
    const userData = {
      name,
      email,
      loginDate: new Date().toISOString(),
      consent: true,
      isAdmin
    };

    // Salva o lead se for novo
    const existingLeadIndex = leads.findIndex(lead => lead.email.toLowerCase() === email.toLowerCase());
    let updatedLeads = leads;

    if (existingLeadIndex === -1) {
      updatedLeads = [...leads, userData];
    } else {
      updatedLeads[existingLeadIndex] = userData;
    }

    setLeads(updatedLeads);
    setUser(userData);

    localStorage.setItem('insight-plus-user', JSON.stringify(userData));
    localStorage.setItem('insight-plus-leads', JSON.stringify(updatedLeads));
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem('insight-plus-user');
  };

  const addLead = (leadData) => {
    const existingLeadIndex = leads.findIndex(lead => lead.email.toLowerCase() === leadData.email.toLowerCase());
    let updatedLeads = leads;

    if (existingLeadIndex === -1) {
      updatedLeads = [...leads, leadData];
    } else {
      updatedLeads[existingLeadIndex] = leadData;
    }

    setLeads(updatedLeads);
    localStorage.setItem('insight-plus-leads', JSON.stringify(updatedLeads));
  };

  return (
    <AuthContext.Provider value={{ user, leads, isLoading, login, logout, addLead }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth deve ser usado dentro de um AuthProvider');
  }
  return context;
};
