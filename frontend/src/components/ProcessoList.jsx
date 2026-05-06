const UF_LABELS = {
  AC: 'Acre', AL: 'Alagoas', AP: 'Amapá', AM: 'Amazonas', BA: 'Bahia',
  CE: 'Ceará', DF: 'Distrito Federal', ES: 'Espírito Santo', GO: 'Goiás',
  MA: 'Maranhão', MT: 'Mato Grosso', MS: 'Mato Grosso do Sul', MG: 'Minas Gerais',
  PA: 'Pará', PB: 'Paraíba', PR: 'Paraná', PE: 'Pernambuco', PI: 'Piauí',
  RJ: 'Rio de Janeiro', RN: 'Rio Grande do Norte', RS: 'Rio Grande do Sul',
  RO: 'Rondônia', RR: 'Roraima', SC: 'Santa Catarina', SP: 'São Paulo',
  SE: 'Sergipe', TO: 'Tocantins',
};

function formatDate(dateStr) {
  if (!dateStr) return '-';
  const [year, month, day] = dateStr.split('-');
  return `${day}/${month}/${year}`;
}

function ProcessoCard({ processo, onEdit, onDelete, onAndamentos }) {
  const isMG = processo.uf?.toUpperCase() === 'MG';

  return (
    <div className={`processo-card ${isMG ? 'card-mg' : ''}`}>
      <div className="card-header-strip">
        <span className={`uf-badge ${isMG ? 'uf-mg' : ''}`}>{processo.uf?.toUpperCase()}</span>
        <span className="numero-processo">{processo.numero_processo}</span>
        <span className="data-badge">📅 {formatDate(processo.data_abertura)}</span>
      </div>

      <div className="card-body">
        <div className="card-row">
          <div className="card-field">
            <label>Cliente</label>
            <p>{processo.cliente}</p>
          </div>
          <div className="card-field">
            <label>Advogado</label>
            <p>{processo.advogado}</p>
          </div>
          <div className="card-field">
            <label>Estado</label>
            <p>{UF_LABELS[processo.uf?.toUpperCase()] || processo.uf}</p>
          </div>
        </div>

        <div className="card-field full-width">
          <label>Descrição</label>
          <p className="descricao-text">{processo.descricao}</p>
        </div>
      </div>

      <div className="card-actions">
        <button className="btn-action btn-andamentos" onClick={() => onAndamentos(processo)}>
          📋 Andamentos
        </button>
        <button className="btn-action btn-edit" onClick={() => onEdit(processo)}>
          ✏️ Editar
        </button>
        <button className="btn-action btn-delete" onClick={() => onDelete(processo.id)}>
          🗑️ Excluir
        </button>
      </div>
    </div>
  );
}

export default function ProcessoList({ processos, loading, onEdit, onDelete, onAndamentos }) {
  if (loading) {
    return (
      <div className="empty-state">
        <div className="spinner" />
        <p>Carregando processos...</p>
      </div>
    );
  }

  if (processos.length === 0) {
    return (
      <div className="empty-state">
        <div className="empty-icon">📂</div>
        <h3>Nenhum processo cadastrado</h3>
        <p>Clique em "Novo Processo" para começar.</p>
      </div>
    );
  }

  return (
    <div className="processo-list">
      {processos.map((p) => (
        <ProcessoCard
          key={p.id}
          processo={p}
          onEdit={onEdit}
          onDelete={onDelete}
          onAndamentos={onAndamentos}
        />
      ))}
    </div>
  );
}
