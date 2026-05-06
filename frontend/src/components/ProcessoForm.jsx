import { useState, useEffect } from 'react';

const UFS = [
  'AC','AL','AP','AM','BA','CE','DF','ES','GO','MA','MT','MS','MG',
  'PA','PB','PR','PE','PI','RJ','RN','RS','RO','RR','SC','SP','SE','TO'
];

const EMPTY_FORM = {
  numero_processo: '',
  data_abertura: '',
  descricao: '',
  cliente: '',
  advogado: '',
  uf: '',
};

export default function ProcessoForm({ processo, onSave, onClose }) {
  const [form, setForm] = useState(EMPTY_FORM);
  const [errors, setErrors] = useState({});
  const [saving, setSaving] = useState(false);
  const isEditing = !!processo;

  useEffect(() => {
    if (processo) {
      setForm({
        numero_processo: processo.numero_processo || '',
        data_abertura: processo.data_abertura || '',
        descricao: processo.descricao || '',
        cliente: processo.cliente || '',
        advogado: processo.advogado || '',
        uf: processo.uf || '',
      });
    }
  }, [processo]);

  const validate = () => {
    const errs = {};
    if (!form.numero_processo.trim()) errs.numero_processo = 'Campo obrigatório';
    if (!form.data_abertura) errs.data_abertura = 'Campo obrigatório';
    if (!form.descricao.trim()) errs.descricao = 'Campo obrigatório';
    if (!form.cliente.trim()) errs.cliente = 'Campo obrigatório';
    if (!form.advogado.trim()) errs.advogado = 'Campo obrigatório';
    if (!form.uf) errs.uf = 'Selecione um estado';
    return errs;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm(prev => ({ ...prev, [name]: value }));
    if (errors[name]) setErrors(prev => ({ ...prev, [name]: null }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const errs = validate();
    if (Object.keys(errs).length > 0) { setErrors(errs); return; }
    setSaving(true);
    try {
      await onSave(form, processo?.id);
    } catch {
      // erros tratados no App
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="modal-overlay" onClick={(e) => e.target === e.currentTarget && onClose()}>
      <div className="modal">
        <div className="modal-header">
          <h2>{isEditing ? '✏️ Editar Processo' : '➕ Novo Processo'}</h2>
          <button className="btn-close" onClick={onClose}>✕</button>
        </div>

        <form onSubmit={handleSubmit} className="modal-body">
          <div className="form-row">
            <div className={`form-group ${errors.numero_processo ? 'has-error' : ''}`}>
              <label>Número do Processo *</label>
              <input
                type="text"
                name="numero_processo"
                value={form.numero_processo}
                onChange={handleChange}
                placeholder="Ex: 1234567-89.2024.8.13.0000"
              />
              {errors.numero_processo && <span className="error-msg">{errors.numero_processo}</span>}
            </div>

            <div className={`form-group ${errors.data_abertura ? 'has-error' : ''}`}>
              <label>Data de Abertura *</label>
              <input
                type="date"
                name="data_abertura"
                value={form.data_abertura}
                onChange={handleChange}
              />
              {errors.data_abertura && <span className="error-msg">{errors.data_abertura}</span>}
            </div>
          </div>

          <div className="form-row">
            <div className={`form-group ${errors.cliente ? 'has-error' : ''}`}>
              <label>Cliente *</label>
              <input
                type="text"
                name="cliente"
                value={form.cliente}
                onChange={handleChange}
                placeholder="Nome do cliente"
              />
              {errors.cliente && <span className="error-msg">{errors.cliente}</span>}
            </div>

            <div className={`form-group ${errors.advogado ? 'has-error' : ''}`}>
              <label>Advogado *</label>
              <input
                type="text"
                name="advogado"
                value={form.advogado}
                onChange={handleChange}
                placeholder="Nome do advogado"
              />
              {errors.advogado && <span className="error-msg">{errors.advogado}</span>}
            </div>
          </div>

          <div className="form-row">
            <div className={`form-group form-group-sm ${errors.uf ? 'has-error' : ''}`}>
              <label>UF *</label>
              <select name="uf" value={form.uf} onChange={handleChange}>
                <option value="">Selecione</option>
                {UFS.map(uf => (
                  <option key={uf} value={uf}>{uf}</option>
                ))}
              </select>
              {errors.uf && <span className="error-msg">{errors.uf}</span>}
            </div>
          </div>

          <div className={`form-group ${errors.descricao ? 'has-error' : ''}`}>
            <label>Descrição *</label>
            <textarea
              name="descricao"
              value={form.descricao}
              onChange={handleChange}
              placeholder="Descreva o processo..."
              rows={4}
            />
            {errors.descricao && <span className="error-msg">{errors.descricao}</span>}
          </div>

          <div className="modal-footer">
            <button type="button" className="btn-secondary" onClick={onClose}>
              Cancelar
            </button>
            <button type="submit" className="btn-primary" disabled={saving}>
              {saving ? 'Salvando...' : isEditing ? 'Salvar Alterações' : 'Cadastrar Processo'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
