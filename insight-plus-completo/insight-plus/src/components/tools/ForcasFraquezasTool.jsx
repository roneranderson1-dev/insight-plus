import React, { useState } from 'react';
import { useAuth } from '../../context/AuthContext';
import { downloadPDF } from '../../utils/pdfDownload';

export const ForcasFraquezasTool = ({ onBack }) => {
  const { user } = useAuth();
  const [forcas, setForcas] = useState(['', '', '']);
  const [fraquezas, setFraquezas] = useState(['', '', '']);
  const [acoes, setAcoes] = useState('');
  const [results, setResults] = useState(null);

  const addForca = () => {
    setForcas([...forcas, '']);
  };

  const addFraqueza = () => {
    setFraquezas([...fraquezas, '']);
  };

  const updateForca = (index, value) => {
    const newForcas = [...forcas];
    newForcas[index] = value;
    setForcas(newForcas);
  };

  const updateFraqueza = (index, value) => {
    const newFraquezas = [...fraquezas];
    newFraquezas[index] = value;
    setFraquezas(newFraquezas);
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const forcasFiltered = forcas.filter(f => f.trim());
    const fraquezasFiltered = fraquezas.filter(f => f.trim());

    if (forcasFiltered.length < 3 || fraquezasFiltered.length < 3) {
      alert('Por favor, liste pelo menos 3 forças e 3 fraquezas');
      return;
    }

    if (!acoes.trim()) {
      alert('Por favor, descreva como transformar fraquezas em oportunidades');
      return;
    }

    setResults({
      forcas: forcasFiltered,
      fraquezas: fraquezasFiltered,
      acoes
    });
  };

  if (results) {
    return (
      <div className="bg-white rounded-2xl shadow-lg p-8" id="forcasReport">
        <div className="text-center mb-8">
          <h2 className="text-3xl font-bold bg-gradient-to-r from-purple-500 to-blue-500 bg-clip-text text-transparent mb-2">
            Análise de Forças e Fraquezas
          </h2>
          <p className="text-slate-600">{user?.name}</p>
          <p className="text-sm text-slate-500">{new Date().toLocaleDateString('pt-BR')}</p>
        </div>

        <div className="grid md:grid-cols-2 gap-6 mb-6">
          <div className="bg-green-50 border border-green-200 rounded-lg p-6">
            <h3 className="font-bold text-green-800 mb-4 text-xl">💪 Suas Forças</h3>
            <ul className="space-y-2">
              {results.forcas.map((f, idx) => (
                <li key={idx} className="flex items-start gap-2 text-green-700">
                  <span className="text-green-500 mt-1">✓</span>
                  <span>{f}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="bg-orange-50 border border-orange-200 rounded-lg p-6">
            <h3 className="font-bold text-orange-800 mb-4 text-xl">⚠️ Áreas de Melhoria</h3>
            <ul className="space-y-2">
              {results.fraquezas.map((f, idx) => (
                <li key={idx} className="flex items-start gap-2 text-orange-700">
                  <span className="text-orange-500 mt-1">•</span>
                  <span>{f}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="bg-blue-50 border border-blue-200 rounded-lg p-6 mb-6">
          <h3 className="font-bold text-blue-800 mb-3 text-xl">🎯 Plano de Ação</h3>
          <p className="text-blue-700 whitespace-pre-line">{results.acoes}</p>
        </div>

        <div className="bg-purple-50 border border-purple-200 rounded-lg p-4 mb-6">
          <h3 className="font-bold text-purple-800 mb-2">💡 Dica:</h3>
          <p className="text-purple-700">
            Foque em potencializar suas forças enquanto trabalha gradualmente nas áreas de melhoria. Use suas forças para compensar fraquezas quando possível.
          </p>
        </div>

        <button
          onClick={() => downloadPDF('forcasReport', 'Forcas-Fraquezas')}
          className="w-full py-4 bg-gradient-to-r from-purple-500 to-blue-500 text-white font-bold rounded-lg hover:shadow-xl transition-all mb-4"
        >
          📥 Baixar Relatório em PDF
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
        🎯 Forças e Fraquezas
      </h2>
      <p className="text-slate-600 mb-6">Identifique suas competências e áreas de melhoria</p>

      <form onSubmit={handleSubmit} className="space-y-6">
        <div>
          <label className="block font-semibold text-slate-700 mb-3">💪 Suas Forças</label>
          <div className="space-y-2 mb-2">
            {forcas.map((forca, idx) => (
              <input
                key={idx}
                type="text"
                value={forca}
                onChange={(e) => updateForca(idx, e.target.value)}
                placeholder={`Ex: Comunicação eficaz`}
                className="w-full px-4 py-3 border-2 border-slate-200 rounded-lg focus:border-purple-500 focus:ring-2 focus:ring-purple-200 outline-none transition-all"
              />
            ))}
          </div>
          <button
            type="button"
            onClick={addForca}
            className="text-purple-600 hover:text-purple-700 text-sm font-semibold"
          >
            + Adicionar Força
          </button>
        </div>

        <div>
          <label className="block font-semibold text-slate-700 mb-3">⚠️ Áreas de Melhoria</label>
          <div className="space-y-2 mb-2">
            {fraquezas.map((fraqueza, idx) => (
              <input
                key={idx}
                type="text"
                value={fraqueza}
                onChange={(e) => updateFraqueza(idx, e.target.value)}
                placeholder={`Ex: Procrastinação`}
                className="w-full px-4 py-3 border-2 border-slate-200 rounded-lg focus:border-purple-500 focus:ring-2 focus:ring-purple-200 outline-none transition-all"
              />
            ))}
          </div>
          <button
            type="button"
            onClick={addFraqueza}
            className="text-purple-600 hover:text-purple-700 text-sm font-semibold"
          >
            + Adicionar Fraqueza
          </button>
        </div>

        <div>
          <label className="block font-semibold text-slate-700 mb-3">
            🎯 Como você pode transformar suas fraquezas em oportunidades?
          </label>
          <textarea
            value={acoes}
            onChange={(e) => setAcoes(e.target.value)}
            rows="4"
            className="w-full px-4 py-3 border-2 border-slate-200 rounded-lg focus:border-purple-500 focus:ring-2 focus:ring-purple-200 outline-none transition-all"
            placeholder="Descreva seu plano de ação..."
          ></textarea>
        </div>

        <button
          type="submit"
          className="w-full py-4 bg-gradient-to-r from-purple-500 to-blue-500 text-white font-bold rounded-lg hover:shadow-xl transition-all"
        >
          Gerar Análise
        </button>
      </form>
    </div>
  );
};
