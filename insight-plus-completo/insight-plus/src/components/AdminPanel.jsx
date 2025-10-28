import React from 'react';
import { useAuth } from '../context/AuthContext';

export const AdminPanel = ({ isOpen, onClose }) => {
  const { leads } = useAuth();

  const exportCSV = () => {
    if (leads.length === 0) {
      alert('⚠️ Não há leads para exportar');
      return;
    }

    let csv = 'Nome,Email,Data/Hora,Consentimento\n';

    leads.forEach(lead => {
      const name = `"${lead.name.replace(/"/g, '""')}"`;
      const email = `"${lead.email.replace(/"/g, '""')}"`;
      const date = `"${new Date(lead.loginDate).toLocaleString('pt-BR').replace(/"/g, '""')}"`;
      const consent = `"${lead.consent ? 'Sim' : 'Não'}"`;

      csv += `${name},${email},${date},${consent}\n`;
    });

    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `insight-plus-leads-${new Date().toISOString().split('T')[0]}.csv`;
    link.click();
    URL.revokeObjectURL(url);

    alert('✅ CSV exportado com sucesso!');
  };

  const copyToClipboard = () => {
    if (leads.length === 0) {
      alert('⚠️ Não há leads para copiar');
      return;
    }

    let text = '📊 LEADS DO INSIGHT+\n\n';

    leads.forEach((lead, index) => {
      text += `${index + 1}. ${lead.name}\n`;
      text += `   Email: ${lead.email}\n`;
      text += `   Data: ${new Date(lead.loginDate).toLocaleString('pt-BR')}\n`;
      text += `   Consentimento: ${lead.consent ? 'Sim' : 'Não'}\n\n`;
    });

    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(() => {
        alert('✅ Dados copiados para a área de transferência!');
      }).catch(() => {
        alert('❌ Erro ao copiar. Tente exportar o CSV.');
      });
    } else {
      const textarea = document.createElement('textarea');
      textarea.value = text;
      textarea.style.position = 'fixed';
      document.body.appendChild(textarea);
      textarea.focus();
      textarea.select();
      try {
        document.execCommand('copy');
        alert('✅ Dados copiados para a área de transferência!');
      } catch {
        alert('❌ Erro ao copiar. Tente exportar o CSV.');
      }
      document.body.removeChild(textarea);
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
      <div className="bg-white rounded-2xl shadow-2xl max-w-4xl w-full max-h-[90vh] overflow-hidden">
        <div className="bg-gradient-to-r from-purple-500 to-blue-500 p-6 text-white">
          <div className="flex justify-between items-center">
            <h2 className="text-2xl font-bold">📊 Leads Cadastrados</h2>
            <button
              onClick={onClose}
              className="text-white hover:text-gray-200 text-2xl"
            >
              ✕
            </button>
          </div>
        </div>

        <div className="p-6 overflow-auto max-h-[70vh]">
          <div className="mb-4 flex gap-4">
            <button
              onClick={exportCSV}
              className="px-4 py-2 bg-green-500 text-white rounded-lg hover:bg-green-600"
            >
              📥 Exportar CSV
            </button>
            <button
              onClick={copyToClipboard}
              className="px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600"
            >
              📋 Copiar Dados
            </button>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full border-collapse">
              <thead>
                <tr className="bg-gray-100">
                  <th className="border p-2 text-left">#</th>
                  <th className="border p-2 text-left">Nome</th>
                  <th className="border p-2 text-left">Email</th>
                  <th className="border p-2 text-left">Data/Hora</th>
                  <th className="border p-2 text-left">Consentimento</th>
                </tr>
              </thead>
              <tbody>
                {leads.length === 0 ? (
                  <tr>
                    <td colSpan="5" className="border p-4 text-center text-slate-500">
                      Nenhum lead cadastrado ainda
                    </td>
                  </tr>
                ) : (
                  leads.map((lead, index) => (
                    <tr key={index} className={index % 2 === 0 ? 'bg-gray-50' : ''}>
                      <td className="border p-2">{index + 1}</td>
                      <td className="border p-2">{lead.name}</td>
                      <td className="border p-2">{lead.email}</td>
                      <td className="border p-2">
                        {new Date(lead.loginDate).toLocaleString('pt-BR')}
                      </td>
                      <td className="border p-2">
                        {lead.consent ? '✅ Sim' : '❌ Não'}
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
};
