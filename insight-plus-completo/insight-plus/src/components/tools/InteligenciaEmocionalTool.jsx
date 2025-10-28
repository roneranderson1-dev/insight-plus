import React, { useState } from 'react';
import { IE_QUESTIONS } from '../../constants/tools';
import { useAuth } from '../../context/AuthContext';
import { downloadPDF } from '../../utils/pdfDownload';

export const InteligenciaEmocionalTool = ({ onBack }) => {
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

    // Verifica se todas as perguntas foram respondidas
    if (Object.keys(answers).length !== IE_QUESTIONS.length) {
      alert('Por favor, responda todas as perguntas');
      return;
    }

    // Calcula os scores por categoria
    const scores = {
      autoconsciencia: 0,
      autocontrole: 0,
      motivacao: 0,
      empatia: 0,
      habilidades: 0
    };

    IE_QUESTIONS.forEach((q, index) => {
      scores[q.category] += answers[index];
    });

    setResults(scores);
  };

  if (results) {
    const categories = {
      autoconsciencia: 'Autoconsciência',
      autocontrole: 'Autocontrole',
      motivacao: 'Motivação',
      empatia: 'Empatia',
      habilidades: 'Habilidades Sociais'
    };

    const total = Object.values(results).reduce((a, b) => a + b, 0);
    const percentage = ((total / 100) * 100).toFixed(0);

    const getLevel = (score) => {
      if (score >= 16) return { level: 'Excelente', color: 'text-green-600' };
      if (score >= 12) return { level: 'Bom', color: 'text-blue-600' };
      if (score >= 8) return { level: 'Moderado', color: 'text-yellow-600' };
      return { level: 'Precisa Melhorar', color: 'text-red-600' };
    };

    return (
      <div className="bg-white rounded-2xl shadow-lg p-8" id="ieReport">
        <div className="text-center mb-8">
          <h2 className="text-3xl font-bold bg-gradient-to-r from-purple-500 to-blue-500 bg-clip-text text-transparent mb-2">
            Inteligência Emocional
          </h2>
          <p className="text-slate-600">{user?.name}</p>
          <p className="text-sm text-slate-500">{new Date().toLocaleDateString('pt-BR')}</p>
        </div>

        <div className="bg-gradient-to-br from-purple-50 to-blue-50 rounded-xl p-6 mb-6 text-center">
          <div className="text-5xl font-bold bg-gradient-to-r from-purple-500 to-blue-500 bg-clip-text text-transparent mb-2">
            {percentage}%
          </div>
          <div className="text-slate-600">Nível de Inteligência Emocional</div>
        </div>

        <div className="grid md:grid-cols-2 gap-4 mb-6">
          {Object.entries(results).map(([key, score]) => {
            const level = getLevel(score);
            return (
              <div key={key} className="bg-white border-2 border-purple-200 rounded-lg p-4">
                <h3 className="font-bold text-slate-800 mb-2">{categories[key]}</h3>
                <div className="flex items-center justify-between">
                  <div className="w-full bg-slate-200 rounded-full h-3 mr-3">
                    <div
                      className="bg-gradient-to-r from-purple-500 to-blue-500 h-3 rounded-full"
                      style={{ width: `${(score / 20) * 100}%` }}
                    ></div>
                  </div>
                  <span className={`font-bold ${level.color}`}>{score}/20</span>
                </div>
                <p className={`text-sm mt-2 ${level.color}`}>{level.level}</p>
              </div>
            );
          })}
        </div>

        <div className="bg-blue-50 border border-blue-200 rounded-lg p-6 mb-6">
          <h3 className="font-bold text-blue-800 mb-3">💡 Análise Geral:</h3>
          <p className="text-blue-700 mb-3">
            Sua inteligência emocional está em um nível {percentage >= 75 ? 'excelente' : percentage >= 50 ? 'bom' : 'que precisa de desenvolvimento'}.
          </p>
          <p className="text-blue-700">
            Trabalhe nas áreas onde você obteve pontuações mais baixas. A inteligência emocional é uma habilidade que pode ser desenvolvida com prática e autoconhecimento.
          </p>
        </div>

        <button
          onClick={() => downloadPDF('ieReport', 'Inteligencia-Emocional')}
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
        ❤️ Inteligência Emocional
      </h2>
      <p className="text-slate-600 mb-6">Avalie cada afirmação de 1 (nunca) a 5 (sempre)</p>

      <form onSubmit={handleSubmit} className="space-y-6">
        {IE_QUESTIONS.map((q, index) => (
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
