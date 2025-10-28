import React, { useState } from 'react';
import { APRENDIZAGEM_QUESTIONS } from '../../constants/tools';
import { useAuth } from '../../context/AuthContext';
import { downloadPDF } from '../../utils/pdfDownload';

export const AprendizagemTool = ({ onBack }) => {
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

    if (Object.keys(answers).length !== APRENDIZAGEM_QUESTIONS.length) {
      alert('Por favor, responda todas as perguntas');
      return;
    }

    const scores = { visual: 0, auditivo: 0, cinestesico: 0, leitura: 0 };

    APRENDIZAGEM_QUESTIONS.forEach((q, index) => {
      scores[q.type] += answers[index];
    });

    setResults(scores);
  };

  if (results) {
    const estilos = {
      visual: { 
        name: 'Visual', 
        desc: 'Você aprende melhor com imagens, gráficos e vídeos. Use mapas mentais e destaque informações coloridas.', 
        icon: '👁️' 
      },
      auditivo: { 
        name: 'Auditivo', 
        desc: 'Você aprende melhor ouvindo. Grave explicações, participe de discussões e ouça podcasts.', 
        icon: '👂' 
      },
      cinestesico: { 
        name: 'Cinestésico', 
        desc: 'Você aprende fazendo. Pratique ativamente, faça experimentos e use objetos físicos.', 
        icon: '✋' 
      },
      leitura: { 
        name: 'Leitura/Escrita', 
        desc: 'Você aprende melhor lendo e escrevendo. Faça resumos, reescreva conceitos e leia muito.', 
        icon: '📝' 
      }
    };

    const dominant = Object.keys(results).reduce((a, b) => results[a] > results[b] ? a : b);

    const dicas = {
      visual: [
        'Use cores e highlighters ao estudar',
        'Crie infográficos e diagramas',
        'Assista vídeos educativos'
      ],
      auditivo: [
        'Grave suas anotações e ouça depois',
        'Estude em grupo e discuta',
        'Ouça podcasts sobre o tema'
      ],
      cinestesico: [
        'Faça pausas para movimento',
        'Use objetos para representar conceitos',
        'Pratique imediatamente o que aprende'
      ],
      leitura: [
        'Reescreva suas anotações',
        'Faça resumos extensos',
        'Leia em voz alta'
      ]
    };

    return (
      <div className="bg-white rounded-2xl shadow-lg p-8" id="aprendizagemReport">
        <div className="text-center mb-8">
          <h2 className="text-3xl font-bold bg-gradient-to-r from-purple-500 to-blue-500 bg-clip-text text-transparent mb-2">
            Seu Estilo de Aprendizagem
          </h2>
          <p className="text-slate-600">{user?.name}</p>
          <p className="text-sm text-slate-500">{new Date().toLocaleDateString('pt-BR')}</p>
        </div>

        <div className="bg-gradient-to-br from-purple-50 to-blue-50 rounded-xl p-6 mb-6 text-center">
          <div className="text-4xl mb-2">{estilos[dominant].icon}</div>
          <div className="text-2xl font-bold bg-gradient-to-r from-purple-500 to-blue-500 bg-clip-text text-transparent mb-2">
            Estilo {estilos[dominant].name}
          </div>
          <p className="text-slate-700">{estilos[dominant].desc}</p>
        </div>

        <div className="space-y-4 mb-6">
          {Object.keys(results).map(type => (
            <div key={type}>
              <div className="flex justify-between mb-2">
                <span className="font-semibold text-slate-700">{estilos[type].icon} {estilos[type].name}</span>
                <span className="font-bold text-purple-600">{results[type]} pts</span>
              </div>
              <div className="w-full bg-slate-200 rounded-full h-3">
                <div
                  className="bg-gradient-to-r from-purple-500 to-blue-500 h-3 rounded-full"
                  style={{ width: `${(results[type] / 10) * 100}%` }}
                ></div>
              </div>
            </div>
          ))}
        </div>

        <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 mb-6">
          <h3 className="font-bold text-blue-800 mb-2">💡 Dicas de Estudo:</h3>
          <ul className="list-disc list-inside text-blue-700 space-y-1">
            {dicas[dominant].map((dica, index) => (
              <li key={index}>{dica}</li>
            ))}
          </ul>
        </div>

        <button
          onClick={() => downloadPDF('aprendizagemReport', 'Estilo-Aprendizagem')}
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
        📚 Estilo de Aprendizagem
      </h2>
      <p className="text-slate-600 mb-6">Avalie cada afirmação de 1 (raramente) a 5 (sempre)</p>

      <form onSubmit={handleSubmit} className="space-y-6">
        {APRENDIZAGEM_QUESTIONS.map((q, index) => (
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
          Descobrir Meu Estilo
        </button>
      </form>
    </div>
  );
};
