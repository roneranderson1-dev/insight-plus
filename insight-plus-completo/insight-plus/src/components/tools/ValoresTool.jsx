import React, { useState } from 'react';
import { VALORES_LIST } from '../../constants/tools';
import { useAuth } from '../../context/AuthContext';
import { downloadPDF } from '../../utils/pdfDownload';

export const ValoresTool = ({ onBack }) => {
  const { user } = useAuth();
  const [selectedValues, setSelectedValues] = useState([]);
  const [reflexao, setReflexao] = useState('');
  const [results, setResults] = useState(null);

  const toggleValue = (value) => {
    if (selectedValues.includes(value)) {
      setSelectedValues(selectedValues.filter(v => v !== value));
    } else if (selectedValues.length < 5) {
      setSelectedValues([...selectedValues, value]);
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (selectedValues.length < 5) {
      alert('Por favor, selecione exatamente 5 valores');
      return;
    }

    if (reflexao.trim().length < 10) {
      alert('Por favor, escreva uma reflexão com pelo menos 10 caracteres');
      return;
    }

    setResults({ valores: selectedValues, reflexao });
  };

  if (results) {
    return (
      <div className="bg-white rounded-2xl shadow-lg p-8" id="valoresReport">
        <div className="text-center mb-8">
          <h2 className="text-3xl font-bold bg-gradient-to-r from-purple-500 to-blue-500 bg-clip-text text-transparent mb-2">
            Seus Valores Pessoais
          </h2>
          <p className="text-slate-600">{user?.name}</p>
          <p className="text-sm text-slate-500">{new Date().toLocaleDateString('pt-BR')}</p>
        </div>

        <div className="bg-gradient-to-br from-purple-50 to-blue-50 rounded-xl p-6 mb-6">
          <h3 className="font-bold text-lg text-purple-800 mb-4">⭐ Seus 5 Valores Principais:</h3>
          <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
            {results.valores.map((valor, index) => (
              <div
                key={index}
                className="bg-white border-2 border-purple-300 rounded-lg p-3 text-center font-semibold text-purple-700"
              >
                {valor}
              </div>
            ))}
          </div>
        </div>

        <div className="bg-blue-50 border border-blue-200 rounded-lg p-6 mb-6">
          <h3 className="font-bold text-blue-800 mb-3">💭 Sua Reflexão:</h3>
          <p className="text-blue-700 whitespace-pre-line">{results.reflexao}</p>
        </div>

        <div className="bg-purple-50 border border-purple-200 rounded-lg p-4 mb-6">
          <h3 className="font-bold text-purple-800 mb-2">💡 Como usar seus valores:</h3>
          <ul className="list-disc list-inside text-purple-700 space-y-1">
            <li>Use-os para tomar decisões importantes</li>
            <li>Alinhe suas ações diárias com eles</li>
            <li>Compartilhe com pessoas próximas</li>
            <li>Revise-os periodicamente</li>
          </ul>
        </div>

        <button
          onClick={() => downloadPDF('valoresReport', 'Valores-Pessoais')}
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
        ⭐ Valores Pessoais
      </h2>
      <p className="text-slate-600 mb-6">Selecione seus 5 valores mais importantes</p>

      <form onSubmit={handleSubmit} className="space-y-6">
        <div>
          <p className="text-sm font-semibold text-slate-700 mb-3">
            Selecionados: {selectedValues.length}/5
          </p>
          <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
            {VALORES_LIST.map((valor) => (
              <button
                key={valor}
                type="button"
                onClick={() => toggleValue(valor)}
                className={`p-3 rounded-lg font-semibold transition-all ${
                  selectedValues.includes(valor)
                    ? 'bg-gradient-to-r from-purple-500 to-blue-500 text-white'
                    : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                }`}
              >
                {valor}
              </button>
            ))}
          </div>
        </div>

        <div>
          <label className="block font-semibold text-slate-700 mb-3">
            💭 Por que estes valores são importantes para você?
          </label>
          <textarea
            value={reflexao}
            onChange={(e) => setReflexao(e.target.value)}
            rows="4"
            className="w-full px-4 py-3 border-2 border-slate-200 rounded-lg focus:border-purple-500 focus:outline-none"
            placeholder="Escreva sua reflexão..."
            required
          ></textarea>
        </div>

        <button
          type="submit"
          className="w-full py-4 bg-gradient-to-r from-purple-500 to-blue-500 text-white font-bold rounded-lg hover:shadow-xl transition-all"
        >
          Gerar Relatório
        </button>
      </form>
    </div>
  );
};
