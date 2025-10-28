import React, { useState } from 'react';
import { useAuth } from '../../context/AuthContext';
import { downloadPDF } from '../../utils/pdfDownload';

export const GestaoTempoTool = ({ onBack }) => {
  const { user } = useAuth();
  const [quadrants, setQuadrants] = useState({
    q1: [''],
    q2: [''],
    q3: [''],
    q4: ['']
  });
  const [results, setResults] = useState(null);

  const handleAddItem = (quadrant) => {
    setQuadrants(prev => ({
      ...prev,
      [quadrant]: [...prev[quadrant], '']
    }));
  };

  const handleRemoveItem = (quadrant, index) => {
    setQuadrants(prev => ({
      ...prev,
      [quadrant]: prev[quadrant].filter((_, i) => i !== index)
    }));
  };

  const handleChangeItem = (quadrant, index, value) => {
    setQuadrants(prev => {
      const updated = [...prev[quadrant]];
      updated[index] = value;
      return {
        ...prev,
        [quadrant]: updated
      };
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const filteredQuadrants = {
      q1: quadrants.q1.filter(v => v.trim()),
      q2: quadrants.q2.filter(v => v.trim()),
      q3: quadrants.q3.filter(v => v.trim()),
      q4: quadrants.q4.filter(v => v.trim())
    };

    setResults(filteredQuadrants);
  };

  if (results) {
    return (
      <div className="bg-white rounded-2xl shadow-lg p-8" id="tempoReport">
        <div className="text-center mb-8">
          <h2 className="text-3xl font-bold bg-gradient-to-r from-purple-500 to-blue-500 bg-clip-text text-transparent mb-2">
            Matriz de Gestão de Tempo
          </h2>
          <p className="text-slate-600">{user?.name}</p>
          <p className="text-sm text-slate-500">{new Date().toLocaleDateString('pt-BR')}</p>
        </div>

        <div className="grid md:grid-cols-2 gap-4 mb-6">
          <div className="bg-green-50 border-2 border-green-300 rounded-lg p-6">
            <h3 className="font-bold text-green-800 mb-3">✅ Urgente e Importante</h3>
            <p className="text-xs text-green-600 mb-3">FAÇA AGORA</p>
            {results.q1.length > 0 ? (
              <ul className="space-y-2">
                {results.q1.map((item, idx) => (
                  <li key={idx} className="text-green-700 flex gap-2">
                    <span>•</span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            ) : (
              <p className="text-green-600 text-sm italic">Nenhuma atividade</p>
            )}
          </div>

          <div className="bg-blue-50 border-2 border-blue-300 rounded-lg p-6">
            <h3 className="font-bold text-blue-800 mb-3">📅 Importante mas Não Urgente</h3>
            <p className="text-xs text-blue-600 mb-3">AGENDE</p>
            {results.q2.length > 0 ? (
              <ul className="space-y-2">
                {results.q2.map((item, idx) => (
                  <li key={idx} className="text-blue-700 flex gap-2">
                    <span>•</span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            ) : (
              <p className="text-blue-600 text-sm italic">Nenhuma atividade</p>
            )}
          </div>

          <div className="bg-orange-50 border-2 border-orange-300 rounded-lg p-6">
            <h3 className="font-bold text-orange-800 mb-3">⏰ Urgente mas Não Importante</h3>
            <p className="text-xs text-orange-600 mb-3">DELEGUE</p>
            {results.q3.length > 0 ? (
              <ul className="space-y-2">
                {results.q3.map((item, idx) => (
                  <li key={idx} className="text-orange-700 flex gap-2">
                    <span>•</span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            ) : (
              <p className="text-orange-600 text-sm italic">Nenhuma atividade</p>
            )}
          </div>

          <div className="bg-red-50 border-2 border-red-300 rounded-lg p-6">
            <h3 className="font-bold text-red-800 mb-3">❌ Nem Urgente Nem Importante</h3>
            <p className="text-xs text-red-600 mb-3">ELIMINE</p>
            {results.q4.length > 0 ? (
              <ul className="space-y-2">
                {results.q4.map((item, idx) => (
                  <li key={idx} className="text-red-700 flex gap-2">
                    <span>•</span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            ) : (
              <p className="text-red-600 text-sm italic">Nenhuma atividade</p>
            )}
          </div>
        </div>

        <div className="bg-purple-50 border border-purple-200 rounded-lg p-4 mb-6">
          <h3 className="font-bold text-purple-800 mb-2">💡 Dica de Produtividade:</h3>
          <p className="text-purple-700">
            Foque mais tempo nas atividades do quadrante 2 (Importante mas Não Urgente) para prevenir crises e alcançar seus objetivos de longo prazo.
          </p>
        </div>

        <button
          onClick={() => downloadPDF('tempoReport', 'Gestao-Tempo')}
          className="w-full py-4 bg-gradient-to-r from-purple-500 to-blue-500 text-white font-bold rounded-lg hover:shadow-xl transition-all mb-4"
        >
          📥 Baixar Matriz em PDF
        </button>

        <button
          onClick={onBack}
          className="w-full py-3 border-2 border-purple-500 text-purple-600 font-bold rounded-lg hover:bg-purple-50 transition-all"
        >
          ← Voltar às Ferramentas
        </button>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-2xl shadow-lg p-8 mb-8">
      <button
        onClick={onBack}
        className="mb-4 text-purple-600 hover:text-purple-700 flex items-center gap-2"
      >
        ← Voltar
      </button>
      <h2 className="text-3xl font-bold bg-gradient-to-r from-purple-500 to-blue-500 bg-clip-text text-transparent mb-4">
        ⚡ Gestão de Tempo - Matriz de Eisenhower
      </h2>
      <p className="text-slate-600 mb-6">Organize suas atividades nos 4 quadrantes</p>

      <form onSubmit={handleSubmit} className="space-y-8">
        {/* Q1 */}
        <div className="border-l-4 border-green-500 pl-4">
          <h3 className="font-bold text-green-800 mb-3">✅ Urgente e Importante (Faça Agora)</h3>
          <div className="space-y-2 mb-3">
            {quadrants.q1.map((item, idx) => (
              <div key={idx} className="flex gap-2">
                <input
                  type="text"
                  value={item}
                  onChange={(e) => handleChangeItem('q1', idx, e.target.value)}
                  placeholder="Ex: Responder emails urgentes"
                  className="flex-1 px-4 py-2 border-2 border-slate-200 rounded-lg focus:border-purple-500"
                />
                {quadrants.q1.length > 1 && (
                  <button
                    type="button"
                    onClick={() => handleRemoveItem('q1', idx)}
                    className="px-3 py-2 bg-red-100 text-red-600 rounded-lg hover:bg-red-200"
                  >
                    ✕
                  </button>
                )}
              </div>
            ))}
          </div>
          <button
            type="button"
            onClick={() => handleAddItem('q1')}
            className="text-green-600 hover:text-green-700 text-sm font-semibold"
          >
            + Adicionar Atividade
          </button>
        </div>

        {/* Q2 */}
        <div className="border-l-4 border-blue-500 pl-4">
          <h3 className="font-bold text-blue-800 mb-3">📅 Importante mas Não Urgente (Agende)</h3>
          <div className="space-y-2 mb-3">
            {quadrants.q2.map((item, idx) => (
              <div key={idx} className="flex gap-2">
                <input
                  type="text"
                  value={item}
                  onChange={(e) => handleChangeItem('q2', idx, e.target.value)}
                  placeholder="Ex: Planejamento estratégico"
                  className="flex-1 px-4 py-2 border-2 border-slate-200 rounded-lg focus:border-purple-500"
                />
                {quadrants.q2.length > 1 && (
                  <button
                    type="button"
                    onClick={() => handleRemoveItem('q2', idx)}
                    className="px-3 py-2 bg-red-100 text-red-600 rounded-lg hover:bg-red-200"
                  >
                    ✕
                  </button>
                )}
              </div>
            ))}
          </div>
          <button
            type="button"
            onClick={() => handleAddItem('q2')}
            className="text-blue-600 hover:text-blue-700 text-sm font-semibold"
          >
            + Adicionar Atividade
          </button>
        </div>

        {/* Q3 */}
        <div className="border-l-4 border-orange-500 pl-4">
          <h3 className="font-bold text-orange-800 mb-3">⏰ Urgente mas Não Importante (Delegue)</h3>
          <div className="space-y-2 mb-3">
            {quadrants.q3.map((item, idx) => (
              <div key={idx} className="flex gap-2">
                <input
                  type="text"
                  value={item}
                  onChange={(e) => handleChangeItem('q3', idx, e.target.value)}
                  placeholder="Ex: Atender chamadas"
                  className="flex-1 px-4 py-2 border-2 border-slate-200 rounded-lg focus:border-purple-500"
                />
                {quadrants.q3.length > 1 && (
                  <button
                    type="button"
                    onClick={() => handleRemoveItem('q3', idx)}
                    className="px-3 py-2 bg-red-100 text-red-600 rounded-lg hover:bg-red-200"
                  >
                    ✕
                  </button>
                )}
              </div>
            ))}
          </div>
          <button
            type="button"
            onClick={() => handleAddItem('q3')}
            className="text-orange-600 hover:text-orange-700 text-sm font-semibold"
          >
            + Adicionar Atividade
          </button>
        </div>

        {/* Q4 */}
        <div className="border-l-4 border-red-500 pl-4">
          <h3 className="font-bold text-red-800 mb-3">❌ Nem Urgente Nem Importante (Elimine)</h3>
          <div className="space-y-2 mb-3">
            {quadrants.q4.map((item, idx) => (
              <div key={idx} className="flex gap-2">
                <input
                  type="text"
                  value={item}
                  onChange={(e) => handleChangeItem('q4', idx, e.target.value)}
                  placeholder="Ex: Redes sociais"
                  className="flex-1 px-4 py-2 border-2 border-slate-200 rounded-lg focus:border-purple-500"
                />
                {quadrants.q4.length > 1 && (
                  <button
                    type="button"
                    onClick={() => handleRemoveItem('q4', idx)}
                    className="px-3 py-2 bg-red-100 text-red-600 rounded-lg hover:bg-red-200"
                  >
                    ✕
                  </button>
                )}
              </div>
            ))}
          </div>
          <button
            type="button"
            onClick={() => handleAddItem('q4')}
            className="text-red-600 hover:text-red-700 text-sm font-semibold"
          >
            + Adicionar Atividade
          </button>
        </div>

        <button
          type="submit"
          className="w-full py-4 bg-gradient-to-r from-purple-500 to-blue-500 text-white font-bold rounded-lg hover:shadow-xl transition-all"
        >
          Gerar Matriz
        </button>
      </form>
    </div>
  );
};
