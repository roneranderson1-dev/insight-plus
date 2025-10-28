import React, { useState } from 'react';
import { useAuth } from '../../context/AuthContext';
import { downloadPDF } from '../../utils/pdfDownload';

export const PropositorTool = ({ onBack }) => {
  const { user } = useAuth();
  const [answers, setAnswers] = useState({
    q1: '',
    q2: '',
    q3: '',
    q4: '',
    q5: ''
  });
  const [results, setResults] = useState(null);

  const handleChange = (field, value) => {
    setAnswers(prev => ({
      ...prev,
      [field]: value
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (Object.values(answers).some(v => v.trim().length < 10)) {
      alert('Por favor, responda todas as perguntas com pelo menos 10 caracteres');
      return;
    }

    setResults(answers);
  };

  if (results) {
    return (
      <div className="bg-white rounded-2xl shadow-lg p-8" id="propositoReport">
        <div className="text-center mb-8">
          <h2 className="text-3xl font-bold bg-gradient-to-r from-purple-500 to-blue-500 bg-clip-text text-transparent mb-2">
            Seu Propósito de Vida
          </h2>
          <p className="text-slate-600">{user?.name}</p>
          <p className="text-sm text-slate-500">{new Date().toLocaleDateString('pt-BR')}</p>
        </div>

        <div className="space-y-6 mb-6">
          <div className="bg-purple-50 border border-purple-200 rounded-lg p-4">
            <h3 className="font-bold text-purple-800 mb-2">❤️ O que você mais ama fazer?</h3>
            <p className="text-purple-700 whitespace-pre-line">{results.q1}</p>
          </div>

          <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
            <h3 className="font-bold text-blue-800 mb-2">💪 Quais são seus maiores talentos?</h3>
            <p className="text-blue-700 whitespace-pre-line">{results.q2}</p>
          </div>

          <div className="bg-indigo-50 border border-indigo-200 rounded-lg p-4">
            <h3 className="font-bold text-indigo-800 mb-2">🌍 Como você quer impactar o mundo?</h3>
            <p className="text-indigo-700 whitespace-pre-line">{results.q3}</p>
          </div>

          <div className="bg-pink-50 border border-pink-200 rounded-lg p-4">
            <h3 className="font-bold text-pink-800 mb-2">⏰ O que te faz perder a noção do tempo?</h3>
            <p className="text-pink-700 whitespace-pre-line">{results.q4}</p>
          </div>

          <div className="bg-green-50 border border-green-200 rounded-lg p-4">
            <h3 className="font-bold text-green-800 mb-2">🚀 Como você se imagina daqui a 10 anos?</h3>
            <p className="text-green-700 whitespace-pre-line">{results.q5}</p>
          </div>
        </div>

        <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4 mb-6">
          <h3 className="font-bold text-yellow-800 mb-2">💡 Próximos Passos:</h3>
          <ul className="list-disc list-inside text-yellow-700 space-y-1">
            <li>Revise suas respostas regularmente</li>
            <li>Identifique 3 ações concretas para este mês</li>
            <li>Compartilhe seu propósito com alguém de confiança</li>
            <li>Alinhe suas decisões com seu propósito</li>
          </ul>
        </div>

        <button
          onClick={() => downloadPDF('propositoReport', 'Proposito-Vida')}
          className="w-full py-4 bg-gradient-to-r from-purple-500 to-blue-500 text-white font-bold rounded-lg hover:shadow-xl transition-all mb-4"
        >
          📥 Baixar Reflexão em PDF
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
        🧭 Propósito de Vida
      </h2>
      <p className="text-slate-600 mb-6">Reflita profundamente sobre estas perguntas</p>

      <form onSubmit={handleSubmit} className="space-y-6">
        <div>
          <label className="block font-semibold text-slate-700 mb-3">1. O que você mais ama fazer?</label>
          <textarea
            value={answers.q1}
            onChange={(e) => handleChange('q1', e.target.value)}
            rows="3"
            className="w-full px-4 py-3 border-2 border-slate-200 rounded-lg focus:border-purple-500 focus:outline-none"
            required
          ></textarea>
        </div>

        <div>
          <label className="block font-semibold text-slate-700 mb-3">2. Quais são seus maiores talentos?</label>
          <textarea
            value={answers.q2}
            onChange={(e) => handleChange('q2', e.target.value)}
            rows="3"
            className="w-full px-4 py-3 border-2 border-slate-200 rounded-lg focus:border-purple-500 focus:outline-none"
            required
          ></textarea>
        </div>

        <div>
          <label className="block font-semibold text-slate-700 mb-3">3. Como você quer impactar o mundo?</label>
          <textarea
            value={answers.q3}
            onChange={(e) => handleChange('q3', e.target.value)}
            rows="3"
            className="w-full px-4 py-3 border-2 border-slate-200 rounded-lg focus:border-purple-500 focus:outline-none"
            required
          ></textarea>
        </div>

        <div>
          <label className="block font-semibold text-slate-700 mb-3">4. O que te faz perder a noção do tempo?</label>
          <textarea
            value={answers.q4}
            onChange={(e) => handleChange('q4', e.target.value)}
            rows="3"
            className="w-full px-4 py-3 border-2 border-slate-200 rounded-lg focus:border-purple-500 focus:outline-none"
            required
          ></textarea>
        </div>

        <div>
          <label className="block font-semibold text-slate-700 mb-3">5. Como você se imagina daqui a 10 anos?</label>
          <textarea
            value={answers.q5}
            onChange={(e) => handleChange('q5', e.target.value)}
            rows="3"
            className="w-full px-4 py-3 border-2 border-slate-200 rounded-lg focus:border-purple-500 focus:outline-none"
            required
          ></textarea>
        </div>

        <button
          type="submit"
          className="w-full py-4 bg-gradient-to-r from-purple-500 to-blue-500 text-white font-bold rounded-lg hover:shadow-xl transition-all"
        >
          Gerar Reflexão
        </button>
      </form>
    </div>
  );
};
