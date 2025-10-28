import React, { useState } from 'react';
import { DISC_QUESTIONS } from '../../constants/tools';
import { useAuth } from '../../context/AuthContext';
import { downloadPDF } from '../../utils/pdfDownload';

export const PersonalidadeTool = ({ onBack }) => {
  const { user } = useAuth();
  const [answers, setAnswers] = useState({});
  const [results, setResults] = useState(null);

  const handleAnswer = (questionIndex, value) => {
    setAnswers(prev => ({
      ...prev,
      [questionIndex]: parseInt(value)
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (Object.keys(answers).length !== DISC_QUESTIONS.length) {
      alert('Por favor, responda todas as perguntas');
      return;
    }

    const scores = { D: 0, I: 0, S: 0, C: 0 };

    DISC_QUESTIONS.forEach((q, index) => {
      scores[q.type] += answers[index];
    });

    setResults(scores);
  };

  if (results) {
    const profiles = {
      D: { name: 'Dominante', desc: 'Você é direto, orientado a resultados e gosta de desafios. Características: decisivo, competitivo e objetivo.', icon: '🎯' },
      I: { name: 'Influente', desc: 'Você é sociável, entusiasta e persuasivo. Características: otimista, expressivo e motivador.', icon: '⭐' },
      S: { name: 'Estável', desc: 'Você é paciente, confiável e trabalha bem em equipe. Características: calmo, leal e consistente.', icon: '🤝' },
      C: { name: 'Consciente', desc: 'Você é analítico, detalhista e preciso. Características: cuidadoso, organizado e metódico.', icon: '📊' }
    };

    const dominant = Object.keys(results).reduce((a, b) => results[a] > results[b] ? a : b);

    return (
      <div className="bg-white rounded-2xl shadow-lg p-8" id="discReport">
        <div className="text-center mb-8">
          <h2 className="text-3xl font-bold bg-gradient-to-r from-purple-500 to-blue-500 bg-clip-text text-transparent mb-2">
            Análise DISC
          </h2>
          <p className="text-slate-600">{user?.name}</p>
          <p className="text-sm text-slate-500">{new Date().toLocaleDateString('pt-BR')}</p>
        </div>

        <div className="bg-gradient-to-br from-purple-50 to-blue-50 rounded-xl p-6 mb-6 text-center">
          <div className="text-4xl mb-2">{profiles[dominant].icon}</div>
          <div className="text-2xl font-bold bg-gradient-to-r from-purple-500 to-blue-500 bg-clip-text text-transparent mb-2">
            Perfil {profiles[dominant].name}
          </div>
          <p className="text-slate-700">{profiles[dominant].desc}</p>
        </div>

        <div className="space-y-4 mb-6">
          {Object.keys(results).map(type => (
            <div key={type}>
              <div className="flex justify-between mb-2">
                <span className="font-semibold text-slate-700">{profiles[type].name} ({type})</span>
                <span className="font-bold text-purple-600">{results[type]} pts</span>
              </div>
              <div className="w-full bg-slate-200 rounded-full h-3">
                <div
                  className="bg-gradient-to-r from-purple-500 to-blue-500 h-3 rounded-full"
                  style={{ width: `${(results[type] / 15) * 100}%` }}
                ></div>
              </div>
            </div>
          ))}
        </div>

        <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 mb-6">
          <h3 className="font-bold text-blue-800 mb-2">💼 No Trabalho:</h3>
          <p className="text-blue-700">
            {dominant === 'D' && 'Você se destaca em liderança, tomada de decisões e gestão de crises.'}
            {dominant === 'I' && 'Você brilha em vendas, networking e motivação de equipes.'}
            {dominant === 'S' && 'Você é excelente em suporte, trabalho em equipe e construção de relacionamentos duradouros.'}
            {dominant === 'C' && 'Você se sobressai em análise, qualidade, pesquisa e processos sistemáticos.'}
          </p>
        </div>

        <button
          onClick={() => downloadPDF('discReport', 'Analise-DISC')}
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
        🧠 Análise de Personalidade DISC
      </h2>
      <p className="text-slate-600 mb-6">Avalie cada afirmação de 1 (discordo totalmente) a 5 (concordo totalmente)</p>

      <form onSubmit={handleSubmit} className="space-y-6">
        {DISC_QUESTIONS.map((q, index) => (
          <div key={index} className="border-b pb-4">
            <p className="font-semibold text-slate-700 mb-3">
              {index + 1}. {q.text}
            </p>
            <div className="flex gap-2 justify-center">
              {[1, 2, 3, 4, 5].map(val => (
                <label key={val} className="flex flex-col items-center cursor-pointer">
                  <input
                    type="radio"
                    name={`q${index}`}
                    value={val}
                    checked={answers[index] === val}
                    onChange={(e) => handleAnswer(index, e.target.value)}
                    className="mb-1"
                  />
                  <span className="text-xs text-slate-600">{val}</span>
                </label>
              ))}
            </div>
          </div>
        ))}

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
