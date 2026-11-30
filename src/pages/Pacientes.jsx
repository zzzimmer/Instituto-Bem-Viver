import { useState } from 'react';
import { useNavigate } from 'react-router-dom';

export default function Pacientes() {
  const navigate = useNavigate();
  // nome do paciente no modal de inativação; null = modal fechado
  const [pacienteInativar, setPacienteInativar] = useState(null);
  const openInativarModal = (nome) => setPacienteInativar(nome);
  const closeInativarModal = () => setPacienteInativar(null);

  return (
    <>
    <main className="flex-1 p-gutter-lg flex flex-col gap-gutter-lg max-w-[1200px]">
      {/* Título e Botão Novo */}
      <div className="flex flex-wrap items-center justify-between gap-gutter-md">
        <div>
          <h1 className="font-headline text-headline-lg text-light-on-surface">Pacientes</h1>
          <p className="font-body text-body-md text-light-on-surface-variant">Consulte, edite ou acesse o prontuário dos pacientes cadastrados.</p>
        </div>
        <button data-component-id="button-with-icon" data-component-type="button" data-component-variant="with-icon" type="button" onClick={() => navigate('/pacientes/novo')} className="inline-flex items-center justify-center gap-gutter-sm px-gutter-lg py-2.5 rounded bg-light-primary text-light-on-primary hover:bg-light-primary-container focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary focus-visible:ring-offset-2 transition-colors duration-state-change">
          <span className="material-symbols-outlined text-[20px]" aria-hidden="true">add</span>
          <span data-design-text-token="label-lg" className="font-label text-label-lg">Novo paciente</span>
        </button>
      </div>
      {/* Barra de Busca e Filtros */}
      <section aria-label="Filtros de busca" className="bg-light-surface-container-lowest rounded-md border border-light-outline-variant p-gutter-md grid grid-cols-1 md:grid-cols-12 gap-gutter-md items-end">
        <div className="md:col-span-6 flex flex-col gap-gutter-xs">
          <label htmlFor="search-paciente" className="font-label text-label-md text-light-on-surface">Buscar por nº de cadastro, nome ou CPF</label>
          <div className="relative flex items-center">
            <span className="material-symbols-outlined text-[20px] text-light-on-surface-variant absolute left-3 pointer-events-none" aria-hidden="true">search</span>
            <input id="search-paciente" type="search" placeholder="Ex.: 00142, Maria Aparecida ou 123.456.789-00" className="w-full pl-10 pr-3 py-2 rounded border border-light-outline bg-light-surface-container-lowest font-body text-body-md text-light-on-surface placeholder:text-light-outline focus:outline-none focus:border-light-primary focus:ring-2 focus:ring-light-primary/20" />
          </div>
        </div>
        <div className="md:col-span-3 flex flex-col gap-gutter-xs">
          <label htmlFor="filter-situacao" className="font-label text-label-md text-light-on-surface">Situação</label>
          <select id="filter-situacao" className="w-full px-3 py-2 rounded border border-light-outline bg-light-surface-container-lowest font-body text-body-md text-light-on-surface focus:outline-none focus:border-light-primary focus:ring-2 focus:ring-light-primary/20" defaultValue="ativo">
            <option value="todos">Todos</option>
            <option value="ativo">Somente Ativos</option>
            <option value="inativo">Somente Inativos</option>
          </select>
        </div>
        <div className="md:col-span-3 flex items-center gap-gutter-sm">
          <button type="button" className="flex-1 px-4 py-2 rounded bg-light-primary-tint text-light-on-primary-tint hover:bg-light-secondary-container font-label text-label-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary">Filtrar</button>
          <button type="button" className="px-3 py-2 rounded border border-light-outline-variant text-light-on-surface-variant hover:bg-light-surface-container-low font-label text-label-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary">Limpar</button>
        </div>
      </section>
      {/* Tabela Paginada (25 itens por página) */}
      <div data-component-id="table-interactive" data-component-type="table" data-component-variant="interactive" className="bg-light-surface-container-lowest rounded-md border border-light-outline-variant overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead className="bg-light-surface-container-low border-b border-light-outline-variant">
              <tr>
                <th scope="col" aria-sort="ascending" className="px-3 py-3">
                  <button type="button" className="inline-flex items-center gap-1 font-label text-label-md text-light-on-surface hover:text-light-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary rounded">
                    <span>Nº cadastro</span>
                    <span className="material-symbols-outlined text-[16px]" aria-hidden="true">arrow_upward</span>
                  </button>
                </th>
                <th scope="col" aria-sort="none" className="px-3 py-3">
                  <button type="button" className="inline-flex items-center gap-1 font-label text-label-md text-light-on-surface-variant hover:text-light-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary rounded">
                    <span>Nome</span>
                    <span className="material-symbols-outlined text-[16px]" aria-hidden="true">unfold_more</span>
                  </button>
                </th>
                <th scope="col" className="px-3 py-3 font-label text-label-md text-light-on-surface-variant">CPF</th>
                <th scope="col" aria-sort="none" className="px-3 py-3">
                  <button type="button" className="inline-flex items-center gap-1 font-label text-label-md text-light-on-surface-variant hover:text-light-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary rounded">
                    <span>Data nasc.</span>
                    <span className="material-symbols-outlined text-[16px]" aria-hidden="true">unfold_more</span>
                  </button>
                </th>
                <th scope="col" className="px-3 py-3 font-label text-label-md text-light-on-surface-variant">Situação</th>
                <th scope="col" className="px-3 py-3 text-right font-label text-label-md text-light-on-surface-variant">Ações</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-light-outline-variant/60">
              <tr className="hover:bg-light-surface-container-low/70">
                <td className="px-gutter-md py-3 font-mono text-mono-md tabular-nums text-light-on-surface">00142</td>
                <td className="px-gutter-md py-3 font-body text-body-md text-light-on-surface font-bold">Maria Aparecida da Silva</td>
                <td className="px-gutter-md py-3 font-mono text-mono-md tabular-nums text-light-on-surface-variant">328.491.028-44</td>
                <td className="px-gutter-md py-3 font-mono text-mono-md tabular-nums text-light-on-surface-variant">14/03/1972</td>
                <td className="px-gutter-md py-3">
                  <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-success-container text-on-success-container font-label text-label-sm">
                    <span className="material-symbols-outlined text-[14px]" aria-hidden="true">check_circle</span>
                    <span>Ativo</span>
                  </span>
                </td>
                <td className="px-gutter-md py-3 text-right">
                  <div className="inline-flex items-center gap-1">
                    <button type="button" title="Ver prontuário" onClick={() => navigate('/pacientes/prontuario')} className="inline-flex items-center gap-1 px-2.5 py-1 rounded text-light-primary hover:bg-light-primary-tint font-label text-label-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary">
                      <span className="material-symbols-outlined text-[16px]" aria-hidden="true">visibility</span>
                      <span>Ver</span>
                    </button>
                    <button type="button" title="Editar paciente" onClick={() => navigate('/pacientes/novo')} className="inline-flex items-center gap-1 px-2.5 py-1 rounded text-light-on-surface-variant hover:bg-light-surface-container-high font-label text-label-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary">
                      <span className="material-symbols-outlined text-[16px]" aria-hidden="true">edit</span>
                      <span>Editar</span>
                    </button>
                    <button type="button" onClick={() => openInativarModal('Maria Aparecida da Silva')} className="inline-flex items-center gap-1 px-2.5 py-1 rounded text-light-error hover:bg-light-error-container font-label text-label-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-error">
                      <span className="material-symbols-outlined text-[16px]" aria-hidden="true">block</span>
                      <span>Inativar</span>
                    </button>
                  </div>
                </td>
              </tr>
              <tr className="hover:bg-light-surface-container-low/70">
                <td className="px-gutter-md py-3 font-mono text-mono-md tabular-nums text-light-on-surface">00141</td>
                <td className="px-gutter-md py-3 font-body text-body-md text-light-on-surface font-bold">José Carlos Ferreira</td>
                <td className="px-gutter-md py-3 font-mono text-mono-md tabular-nums text-light-on-surface-variant">194.820.315-90</td>
                <td className="px-gutter-md py-3 font-mono text-mono-md tabular-nums text-light-on-surface-variant">02/09/1958</td>
                <td className="px-gutter-md py-3">
                  <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-success-container text-on-success-container font-label text-label-sm">
                    <span className="material-symbols-outlined text-[14px]" aria-hidden="true">check_circle</span>
                    <span>Ativo</span>
                  </span>
                </td>
                <td className="px-gutter-md py-3 text-right">
                  <div className="inline-flex items-center gap-1">
                    <button type="button" onClick={() => navigate('/pacientes/prontuario')} className="inline-flex items-center gap-1 px-2.5 py-1 rounded text-light-primary hover:bg-light-primary-tint font-label text-label-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary">
                      <span className="material-symbols-outlined text-[16px]" aria-hidden="true">visibility</span>
                      <span>Ver</span>
                    </button>
                    <button type="button" onClick={() => navigate('/pacientes/novo')} className="inline-flex items-center gap-1 px-2.5 py-1 rounded text-light-on-surface-variant hover:bg-light-surface-container-high font-label text-label-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary">
                      <span className="material-symbols-outlined text-[16px]" aria-hidden="true">edit</span>
                      <span>Editar</span>
                    </button>
                    <button type="button" onClick={() => openInativarModal('José Carlos Ferreira')} className="inline-flex items-center gap-1 px-2.5 py-1 rounded text-light-error hover:bg-light-error-container font-label text-label-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-error">
                      <span className="material-symbols-outlined text-[16px]" aria-hidden="true">block</span>
                      <span>Inativar</span>
                    </button>
                  </div>
                </td>
              </tr>
              <tr className="hover:bg-light-surface-container-low/70">
                <td className="px-gutter-md py-3 font-mono text-mono-md tabular-nums text-light-on-surface">00140</td>
                <td className="px-gutter-md py-3 font-body text-body-md text-light-on-surface font-bold">Francisca Oliveira Souza</td>
                <td className="px-gutter-md py-3 font-mono text-mono-md tabular-nums text-light-on-surface-variant">512.004.773-12</td>
                <td className="px-gutter-md py-3 font-mono text-mono-md tabular-nums text-light-on-surface-variant">27/11/1965</td>
                <td className="px-gutter-md py-3">
                  <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-success-container text-on-success-container font-label text-label-sm">
                    <span className="material-symbols-outlined text-[14px]" aria-hidden="true">check_circle</span>
                    <span>Ativo</span>
                  </span>
                </td>
                <td className="px-gutter-md py-3 text-right">
                  <div className="inline-flex items-center gap-1">
                    <button type="button" onClick={() => navigate('/pacientes/prontuario')} className="inline-flex items-center gap-1 px-2.5 py-1 rounded text-light-primary hover:bg-light-primary-tint font-label text-label-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary">
                      <span className="material-symbols-outlined text-[16px]" aria-hidden="true">visibility</span>
                      <span>Ver</span>
                    </button>
                    <button type="button" onClick={() => navigate('/pacientes/novo')} className="inline-flex items-center gap-1 px-2.5 py-1 rounded text-light-on-surface-variant hover:bg-light-surface-container-high font-label text-label-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary">
                      <span className="material-symbols-outlined text-[16px]" aria-hidden="true">edit</span>
                      <span>Editar</span>
                    </button>
                    <button type="button" onClick={() => openInativarModal('Francisca Oliveira Souza')} className="inline-flex items-center gap-1 px-2.5 py-1 rounded text-light-error hover:bg-light-error-container font-label text-label-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-error">
                      <span className="material-symbols-outlined text-[16px]" aria-hidden="true">block</span>
                      <span>Inativar</span>
                    </button>
                  </div>
                </td>
              </tr>
              <tr className="hover:bg-light-surface-container-low/70 bg-light-surface-container-low/40">
                <td className="px-gutter-md py-3 font-mono text-mono-md tabular-nums text-light-on-surface-variant">00139</td>
                <td className="px-gutter-md py-3 font-body text-body-md text-light-on-surface-variant">Antônio Marcos Pereira</td>
                <td className="px-gutter-md py-3 font-mono text-mono-md tabular-nums text-light-on-surface-variant">087.641.290-05</td>
                <td className="px-gutter-md py-3 font-mono text-mono-md tabular-nums text-light-on-surface-variant">19/05/1981</td>
                <td className="px-gutter-md py-3">
                  <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-light-surface-container-high text-light-on-surface-variant border border-light-outline-variant font-label text-label-sm">
                    <span className="material-symbols-outlined text-[14px]" aria-hidden="true">cancel</span>
                    <span>Inativo</span>
                  </span>
                </td>
                <td className="px-gutter-md py-3 text-right">
                  <div className="inline-flex items-center gap-1">
                    <button type="button" onClick={() => navigate('/pacientes/prontuario')} className="inline-flex items-center gap-1 px-2.5 py-1 rounded text-light-primary hover:bg-light-primary-tint font-label text-label-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary">
                      <span className="material-symbols-outlined text-[16px]" aria-hidden="true">visibility</span>
                      <span>Ver</span>
                    </button>
                    <button type="button" onClick={() => navigate('/pacientes/novo')} className="inline-flex items-center gap-1 px-2.5 py-1 rounded text-light-on-surface-variant hover:bg-light-surface-container-high font-label text-label-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary">
                      <span className="material-symbols-outlined text-[16px]" aria-hidden="true">edit</span>
                      <span>Editar</span>
                    </button>
                  </div>
                </td>
              </tr>
            </tbody>
          </table>
        </div>
        {/* Paginação (25 itens por página) */}
        <div className="flex flex-wrap items-center justify-between gap-gutter-md px-gutter-md py-3 bg-light-surface-container-low border-t border-light-outline-variant">
          <span className="font-body text-body-sm text-light-on-surface-variant tabular-nums">Exibindo 25 itens por página • Mostrando 1–25 de 148 pacientes</span>
          <nav aria-label="Paginação" className="inline-flex items-center gap-1">
            <button type="button" disabled className="px-2.5 py-1 rounded border border-light-outline-variant bg-light-surface-container-high font-label text-label-md text-light-on-surface-variant cursor-not-allowed">Anterior</button>
            <button type="button" aria-current="page" className="px-3 py-1 rounded bg-light-primary font-label text-label-md text-light-on-primary">1</button>
            <button type="button" className="px-3 py-1 rounded border border-light-outline-variant bg-light-surface-container-lowest font-label text-label-md text-light-on-surface hover:bg-light-primary-tint">2</button>
            <button type="button" className="px-3 py-1 rounded border border-light-outline-variant bg-light-surface-container-lowest font-label text-label-md text-light-on-surface hover:bg-light-primary-tint">3</button>
            <span className="px-1.5 text-light-on-surface-variant">...</span>
            <button type="button" className="px-3 py-1 rounded border border-light-outline-variant bg-light-surface-container-lowest font-label text-label-md text-light-on-surface hover:bg-light-primary-tint">6</button>
            <button type="button" className="px-2.5 py-1 rounded border border-light-outline-variant bg-light-surface-container-lowest font-label text-label-md text-light-on-surface hover:bg-light-primary-tint">Próxima</button>
          </nav>
        </div>
      </div>
    </main>

    {pacienteInativar && (
    <div id="modal-inativar" role="dialog" aria-modal="true" aria-labelledby="modal-inativar-title" className="fixed inset-0 z-50 bg-light-scrim/50 flex items-center justify-center p-gutter-md">
      <div className="bg-light-surface-container-lowest rounded-md border border-light-outline-variant max-w-md w-full p-gutter-lg flex flex-col gap-gutter-md">
        <div className="flex items-start gap-gutter-sm">
          <div className="w-10 h-10 rounded-full bg-light-error-container text-light-on-error-container flex items-center justify-center shrink-0">
            <span className="material-symbols-outlined text-[22px]" aria-hidden="true">warning</span>
          </div>
          <div>
            <h2 id="modal-inativar-title" className="font-headline text-headline-sm text-light-on-surface">Inativar paciente?</h2>
            <p className="font-body text-body-md text-light-on-surface-variant mt-1">O cadastro de <strong id="modal-paciente-nome" className="text-light-on-surface">{pacienteInativar}</strong> possui histórico de atendimentos e será marcado como <strong>Inativo</strong> (sem perder os registros).</p>
          </div>
        </div>
        <div className="flex items-center justify-end gap-gutter-sm pt-gutter-sm">
          <button type="button" onClick={() => closeInativarModal()} className="px-4 py-2 rounded border border-light-outline bg-light-surface-container-lowest text-light-on-surface hover:bg-light-surface-container-low font-label text-label-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary">Cancelar</button>
          <button type="button" onClick={() => closeInativarModal()} className="px-4 py-2 rounded bg-light-error text-light-on-error hover:opacity-90 font-label text-label-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-error">Confirmar inativação</button>
        </div>
      </div>
    </div>
    )}
    </>
  );
}
