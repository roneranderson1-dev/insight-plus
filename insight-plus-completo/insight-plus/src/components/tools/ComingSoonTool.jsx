import React, { useEffect } from 'react';

export const ComingSoonTool = ({ toolName, onBack }) => {
  useEffect(() => {
    alert(`🚀 ${toolName}\n\nEm breve! Esta ferramenta está sendo desenvolvida.`);
    onBack();
  }, [toolName, onBack]);

  return null;
};
