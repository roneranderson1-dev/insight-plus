import React, { useState, useEffect } from 'react';
import { Chart } from 'chart.js/auto';
import { RODA_VIDA_AREAS } from '../../constants/tools';
import { useAuth } from '../../context/AuthContext';
import { downloadPDF } from '../../utils/pdfDownload';

export const RodaVidaTool = ({ onBack }) => {
  const { user } = useAuth();
  const [results, setResults] = useState(null);
  const [scores, setScores] = useState({});
  const [chartInstance, setChartInstance] = useState(null);

  const handleScoreChange = (areaId, value) => {
    setScores(prev => ({
      ...prev,
      [areaId]: parseInt(value)
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    
    // Verifica se todos os campos foram preenchidos
    const allFilled = RODA_VIDA_AREAS.every(area => scores[area.id] !== undefined);
    if (!allFilled) {
      alert('Por favor, avalie todas as áreas');
      return;
    }

    setResults(scores);
  };

  useEffect(() => {
    if (results) {
      // Renderiza o gráfico após os resultados serem definidos
      setTimeout(() => {
        createChart();
      }, 100);
    }

    return () => {
      if (chartInstance) {
        chartInstance.destroy();
      }
    };
  }, [results]);

  const createChart = () => {
    const ctx = document.getElementById('rodaVidaChart');
    if (!ctx) return;

    if (chartInstance) {
      chartInstance.destroy();
    }

    const labels = RODA_VIDA_AREAS.map(area => area.name);
    const data = RODA_VIDA_AREAS.map(area => results[area.id] || 0);

    const newChart = new Chart(ctx, {
      type: 'radar',
      data: {
        labels: labels,
        datasets: [{
          label: 'Sua Pontuação',
          data: data,
          fill: true,
          backgroundColor: 'rgba(147, 51, 234, 0.2)',
          borderColor: 'rgb(147, 51, 234)',
          pointBackgroundColor: 'rgb(147, 51, 234)',
          pointBorderColor: '#fff',
          pointHoverBackgroundColor: '#fff',
          pointHoverBorderColor: 'rgb(147, 51, 234)',
          pointRadius: 5,
          pointHoverRadius: 7,
          borderWidth: 3
        }]
      },
      options: {
        responsive: true,
        maintainAspectRatio: true,
        scales: {
          r: {
            beginAtZero: true,
            max: 10,
            min: 0,
            ticks: {
              stepSize: 2,
              font: {
                size: 12
              }
            },
            pointLabels: {
              font: {
                size: 13,
                weight: 'bold'
              },
              color: '#334155'
            },
            grid: {
              color: 'rgba(147, 51, 234, 0.1)'
            },
            angleLines: {
              color: 'rgba(147, 51, 234, 0.2)'
            }
          }
        },
        plugins: {
          legend: {
            display: false
          }
        }
      }
    });

    setChartInstance(newChart);
  };

  if (results) {
    const total = Object.values(results).reduce((a, b) => a + b, 0);
    const average = (total / RODA_VIDA_AREAS.length).toFixed(1);
    const lowAreas = RODA_VIDA_AREAS.filter(area => results[area.id] <= 4).map(a => a.name);
    const highAreas = RODA_VIDA_AREAS.filter(area => results[area.id] >= 8).map(a => a.name);

    return (
      <div className="bg-white rounded-2xl shadow-lg p-8" id="rodaVidaReport">
        <div className="text-center mb-8">
          <h2 className="text-3xl font-bold bg-gradient-to-r from-purple-500 to-blue-500 bg-clip-text text-transparent mb-2">
            Resultado da Roda da Vida
          </h2>
          <p className="text-slate-600">{user?.name}</p>
          <p className="text-sm text-slate-500">{new Date().toLocaleDateString('pt-BR')}</p>
        </div>

        <div className="bg-gradient-to-br from-purple-50 to-blue-50 rounded-xl p-6 mb-6">
          <div className="text-center">
            <div className="text-5xl font-bold bg-gradient-to-r from-purple-500 to-blue-500 bg-clip-text text-transparent mb-2">
              {average}
            </div>
            <div className="text-slate-600">Média Geral</div>
          </div>
        </div>

        <div className="bg-white border-2 border-purple-200 rounded-xl p-6 mb-6">
          <h3 className="text-xl font-bold text-center text-slate-800 mb-4">📊 Visualização da Roda da Vida</h3>
          <div className="max-w-lg mx-auto">
            <canvas id="rodaVidaChart"></canvas>
          </div>
        </div>

        <div className="space-y-4 mb-6">
          {RODA_VIDA_AREAS.map(area => (
            <div key={area.id}>
              <div className="flex justify-between mb-2">
                <span className="font-semibold text-slate-700">{area.name}</span>
                <span className="font-bold text-purple-600">{results[area.id]}/10</span>
              </div>
              <div className="w-full bg-slate-200 rounded-full h-3">
                <div
                  className="bg-gradient-to-r from-purple-500 to-blue-500 h-3 rounded-full transition-all"
                  style={{ width: `${results[area.id] * 10}%` }}
                ></div>
              </div>
            </div>
          ))}
        </div>

        {lowAreas.length > 0 && (
          <div className="bg-red-50 border border-red-200 rounded-lg p-4 mb-4">
            <h3 className="font-bold text-red-800 mb-2">⚠️ Áreas que Precisam de Atenção:</h3>
            <ul className="list-disc list-inside text-red-700">
              {lowAreas.map((area, idx) => (
                <li key={idx}>{area}</li>
              ))}
            </ul>
          </div>
        )}

        {highAreas.length > 0 && (
          <div className="bg-green-50 border border-green-200 rounded-lg p-4 mb-4">
            <h3 className="font-bold text-green-800 mb-2">✅ Áreas Fortes:</h3>
            <ul className="list-disc list-inside text-green-700">
              {highAreas.map((area, idx) => (
                <li key={idx}>{area}</li>
              ))}
            </ul>
          </div>
        )}

        <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 mb-6">
          <h3 className="font-bold text-blue-800 mb-2">💡 Recomendações:</h3>
          <p className="text-blue-700 mb-2">Foque nas áreas com pontuação mais baixa para criar mais equilíbrio em sua vida.</p>
          <p className="text-blue-700">Desenvolva um plano de ação específico para cada área que precisa de atenção.</p>
        </div>

        <button
          onClick={() => downloadPDF('rodaVidaReport', 'Roda-da-Vida')}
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
        ⭕ Roda da Vida
      </h2>
      <p className="text-slate-600 mb-6">
        Avalie o equilíbrio entre diferentes áreas da sua vida de 1 (muito insatisfeito) a 10 (muito satisfeito)
      </p>

      <form onSubmit={handleSubmit} className="space-y-6">
        {RODA_VIDA_AREAS.map(area => (
          <div key={area.id}>
            <div className="flex justify-between mb-2">
              <label className="font-semibold text-slate-700">{area.name}</label>
              <span className="font-bold text-purple-600">{scores[area.id] || 0}/10</span>
            </div>
            <input
              type="range"
              min="0"
              max="10"
              value={scores[area.id] || 0}
              onChange={(e) => handleScoreChange(area.id, e.target.value)}
              className="w-full h-2 bg-slate-200 rounded-lg appearance-none cursor-pointer"
            />
          </div>
        ))}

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
