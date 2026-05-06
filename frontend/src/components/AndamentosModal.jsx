import { useState, useEffect } from 'react';
import { andamentosApi } from '../services/api';

function formatDate(dateStr) {
  if (!dateStr) return '-';
  const [year, month, day] = dateStr.split('-');
  return `${day}/${month}/${year}`;
}

const EMPTY_AND = { data: '', descricao: '' };

export default function AndamentosModal({ processo, onClose, showToast }) {
  const [andamentos, setAndamentos] = useState([]);
  const [loading, setLoading] = useState(false);
  const [form, setForm] = useState(EMPTY_AND);
  const [editingId, setEditingId] = useState(null);
  const [formErrors, setFormErrors] = useState({});
  const [saving, setSaving] = useState(false);
  const [apiAvailable, setApiAvailable] = useState(true);

  const fetchAndamentos = async () => {
    setLoading(true);
    try {
      const data = await andamentosApi.list(processo.id);
      setAndamentos(Array.isArray(data) ? data : data.data || []);
    } catch {
      setApiAvailable(false);
      setAndamentos([]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchAndamentos();
  }, [processo.id]);

  const validate = () => {
    const errs = {};
    if (!form.data) errs.data = 'Campo obrigatório';
    if (!form.descricao.trim()) errs.descricao = 'Campo obrigatório';
    return errs;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm(prev => ({ ...prev, [name]: value }));
    if (formErrors[name]) setFormErrors(prev => ({ ...prev, [name]: null }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const errs = validate();
    if (Object.keys(errs).length > 0) { setFormErrors(errs); return; }
    setSaving(true);
    try {
      if (editingId) {
        await andamentosApi.update(processo.id, editingId, form);
        showToast('Andamento atualizado!');
      } else {
        await andamentosApi.create(processo.id, form);
        showToast('Andamento adicionado!');
      }
      setForm(EMPTY_AND);
      setEditingId(null);
      fetchAndamentos();
    } catch {
      showToast('Erro ao salvar andamento', 'error');
    } finally {
      setSaving(false);
    }
  };

  const handleEdit = (and) => {
    setEditingId(and.id);
    setForm({ data: and.data, descricao: and.descricao });
  };

  const handleDelete = async (id) => {
    if (!confirm('Excluir este andamento?')) return;
    try {
      await andamentosApi.delete(processo.id, id);
      showToast('Andamento removido!');
      fetchAndamentos();
    } catch {
      showToast('Erro ao remover andamento', 'error');
    }
  };

  const cancelEdit = () => {
    setEditingId(null);
    setForm(EMPTY_AND);
    setFormErrors({});
  };

  return (
    <div className="modal-overlay" onClick={(e) => e.target === e.currentTarget && onClose()}>
      <div className="modal modal-wide">
        <div className="modal-header">
          <div>
            <h2>📋 Andamentos</h2>
            <p className="modal-subtitle">Processo: <strong>{processo.numero_processo}</strong> — {processo.cliente}</p>
          </div>
          <button className="btn-close" onClick={onClose}>✕</button>
        </div>

        <div className="modal-body modal-body-split">
          {/* Formulário de andamento */}
          <div className="and-form-section">
            <h3>{editingId ? '✏️ Editar Andamento' : '➕ Novo Andamento'}</h3>
            <form onSubmit={handleSubmit}>
              <div className={`form-group ${formErrors.data ? 'has-error' : ''}`}>
                <label>Data *</label>
                <input type="date" name="data" value={form.data} onChange={handleChange} />
                {formErrors.data && <span className="error-msg">{formErrors.data}</span>}
              </div>
              <div className={`form-group ${formErrors.descricao ? 'has-error' : ''}`}>
                <label>Descrição *</label>
                <textarea
                  name="descricao"
                  value={form.descricao}
                  onChange={handleChange}
                  rows={4}
                  placeholder="Descreva o andamento..."
                />
                {formErrors.descricao && <span className="error-msg">{formErrors.descricao}</span>}
              </div>
              <div className="and-form-actions">
                {editingId && (
                  <button type="button" className="btn-secondary" onClick={cancelEdit}>
                    Cancelar
                  </button>
                )}
                <button type="submit" className="btn-primary" disabled={saving}>
                  {saving ? 'Salvando...' : editingId ? 'Salvar' : 'Adicionar'}
                </button>
              </div>
            </form>
          </div>

          {/* Lista de andamentos */}
          <div className="and-list-section">
            <h3>Histórico ({andamentos.length})</h3>
            {!apiAvailable && (
              <div className="api-warning">
                ⚠️ Rota de andamentos não disponível no backend ainda. Adicione as rotas no Laravel para habilitar esta funcionalidade.
              </div>
            )}
            {loading ? (
              <div className="empty-state-sm"><div className="spinner" /></div>
            ) : andamentos.length === 0 ? (
              <div className="empty-state-sm">
                <p>Nenhum andamento registrado.</p>
              </div>
            ) : (
              <div className="and-list">
                {andamentos.map(and => (
                  <div key={and.id} className={`and-item ${editingId === and.id ? 'and-editing' : ''}`}>
                    <div className="and-meta">
                      <span className="and-date">📅 {formatDate(and.data)}</span>
                      <div className="and-actions">
                        <button className="btn-icon" onClick={() => handleEdit(and)} title="Editar">✏️</button>
                        <button className="btn-icon btn-icon-del" onClick={() => handleDelete(and.id)} title="Excluir">🗑️</button>
                      </div>
                    </div>
                    <p className="and-desc">{and.descricao}</p>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
