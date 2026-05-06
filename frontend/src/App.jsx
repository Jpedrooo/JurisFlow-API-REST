import { useState, useEffect, useCallback } from 'react';
import { processosApi } from './services/api';
import ProcessoList from './components/ProcessoList';
import ProcessoForm from './components/ProcessoForm';
import AndamentosModal from './components/AndamentosModal';
import Toast from './components/Toast';
import './App.css';

export default function App() {
  const [processos, setProcessos] = useState([]);
  const [totalProcessos, setTotalProcessos] = useState(0);
  const [currentPage, setCurrentPage] = useState(1);
  const [loading, setLoading] = useState(false);

  const [modalState, setModalState] = useState({ type: null, data: null });
  const [toast, setToast] = useState(null);

  const regsPerPage = 3;
  const totalPages = Math.ceil(totalProcessos / regsPerPage);

  const showToast = useCallback((message, type = 'success') => {
    setToast({ message, type });
    setTimeout(() => setToast(null), 4000);
  }, []);

  const fetchProcessos = useCallback(async (page = 1) => {
    setLoading(true);
    try {
      const result = await processosApi.list(page);
      setProcessos(result.data || []);
      setTotalProcessos(result.infos?.total_users || 0);
    } catch {
      showToast('Erro ao carregar processos', 'error');
    } finally {
      setLoading(false);
    }
  }, [showToast]);

  useEffect(() => {
    fetchProcessos(currentPage);
  }, [currentPage, fetchProcessos]);

  const handleSave = async (data, editingId) => {
    try {
      if (editingId) {
        await processosApi.update(editingId, data);
        showToast('Processo atualizado com sucesso!');
      } else {
        await processosApi.create(data);
        const msg = data.uf?.toUpperCase() === 'MG'
          ? 'Processo de MG criado com sucesso'
          : 'Processo fora de MG criado com sucesso';
        showToast(msg);
      }
      setModalState({ type: null, data: null });
      fetchProcessos(currentPage);
    } catch (err) {
      const errors = err?.data?.errors;
      if (errors) {
        const msgs = Object.values(errors).flat().join('\n');
        showToast(msgs, 'error');
      } else {
        showToast('Erro ao salvar processo', 'error');
      }
      throw err;
    }
  };

  const handleDelete = async (id) => {
    if (!confirm('Deseja realmente excluir este processo?')) return;
    try {
      await processosApi.delete(id);
      showToast('Processo removido com sucesso!');
      const newPage = processos.length === 1 && currentPage > 1 ? currentPage - 1 : currentPage;
      setCurrentPage(newPage);
      fetchProcessos(newPage);
    } catch {
      showToast('Erro ao remover processo', 'error');
    }
  };

  const openAdd = () => setModalState({ type: 'form', data: null });
  const openEdit = (processo) => setModalState({ type: 'form', data: processo });
  const openAndamentos = (processo) => setModalState({ type: 'andamentos', data: processo });
  const closeModal = () => setModalState({ type: null, data: null });

  return (
    <div className="app">
      <header className="app-header">
        <div className="header-inner">
          <div className="header-brand">
            <div className="brand-icon">⚖️</div>
            <div>
              <h1>JurisFlow</h1>
              <span>Sistema de Processos Judiciais</span>
            </div>
          </div>
          <button className="btn-primary" onClick={openAdd}>
            <span>+</span> Novo Processo
          </button>
        </div>
      </header>

      <main className="app-main">
        <div className="main-inner">
          <div className="section-header">
            <div>
              <h2>Processos Cadastrados</h2>
              <p className="total-count">
                {loading ? 'Carregando...' : `${totalProcessos} processo${totalProcessos !== 1 ? 's' : ''} no total`}
              </p>
            </div>
          </div>

          <ProcessoList
            processos={processos}
            loading={loading}
            onEdit={openEdit}
            onDelete={handleDelete}
            onAndamentos={openAndamentos}
          />

          {totalPages > 1 && (
            <div className="pagination">
              <button
                className="btn-page"
                disabled={currentPage === 1}
                onClick={() => setCurrentPage(p => p - 1)}
              >
                ‹ Anterior
              </button>
              <div className="page-numbers">
                {Array.from({ length: totalPages }, (_, i) => i + 1).map(p => (
                  <button
                    key={p}
                    className={`btn-page-num ${p === currentPage ? 'active' : ''}`}
                    onClick={() => setCurrentPage(p)}
                  >
                    {p}
                  </button>
                ))}
              </div>
              <button
                className="btn-page"
                disabled={currentPage === totalPages}
                onClick={() => setCurrentPage(p => p + 1)}
              >
                Próximo ›
              </button>
            </div>
          )}
        </div>
      </main>

      {modalState.type === 'form' && (
        <ProcessoForm
          processo={modalState.data}
          onSave={handleSave}
          onClose={closeModal}
        />
      )}

      {modalState.type === 'andamentos' && (
        <AndamentosModal
          processo={modalState.data}
          onClose={closeModal}
          showToast={showToast}
        />
      )}

      {toast && <Toast message={toast.message} type={toast.type} />}
    </div>
  );
}
