import React from 'react';
import { TOOLS } from '../constants/tools';

export const ToolsGrid = ({ onSelectTool }) => {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
      {TOOLS.map((tool) => (
        <div
          key={tool.id}
          onClick={() => onSelectTool(tool.id)}
          className="group bg-white rounded-xl p-6 shadow-sm hover:shadow-xl transition-all border border-slate-100 hover:border-purple-200 cursor-pointer"
        >
          <div className={`w-12 h-12 bg-gradient-to-br ${tool.color} rounded-lg flex items-center justify-center mb-4 group-hover:scale-110 transition-transform shadow-lg text-2xl`}>
            {tool.icon}
          </div>
          <h4 className="font-semibold text-slate-800 mb-2 group-hover:text-purple-600">
            {tool.name}
          </h4>
          <p className="text-sm text-slate-600 mb-4">{tool.description}</p>
          <div className="flex items-center text-purple-600 text-sm font-medium">
            Iniciar →
          </div>
        </div>
      ))}
    </div>
  );
};
