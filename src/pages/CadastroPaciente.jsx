import { useState } from 'react';
import { useNavigate } from 'react-router-dom';

export default function CadastroPaciente() {
  const navigate = useNavigate();
  const [aba, setAba] = useState('identificacao');
  const [salvando, setSalvando] = useState(false);
  const [salvo, setSalvo] = useState(false);
  const [modalMembro, setModalMembro] = useState(false);
  const [modalDescartar, setModalDescartar] = useState(false);

  const switchTab = (nome) => setAba(nome);

  function simularSalvamento() {
    setSalvando(true);
    setTimeout(() => {
      setSalvando(false);
      setSalvo(true);
    }, 800);
  }

  return (
    <>
    <main className="flex-1 p-gutter-lg flex flex-col gap-gutter-lg max-w-[1100px]">
      {/* Cabeçalho da Página */}
      <div className="flex flex-wrap items-center justify-between gap-gutter-md">
        <div className="flex items-center gap-gutter-sm">
          <button type="button" aria-label="Voltar para listagem de pacientes" onClick={() => navigate('/pacientes')} className="p-2 rounded border border-light-outline-variant bg-light-surface-container-lowest hover:bg-light-surface-container-low text-light-on-surface focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary">
            <span className="material-symbols-outlined text-[20px]" aria-hidden="true">arrow_back</span>
          </button>
          <div>
            <h1 className="font-headline text-headline-lg text-light-on-surface">Editar Paciente — Maria Aparecida da Silva</h1>
            <p className="font-body text-body-sm text-light-on-surface-variant">Campos marcados com <span className="text-light-error font-bold">*</span> são obrigatórios.</p>
          </div>
        </div>
        <div className="flex items-center gap-gutter-sm">
          <button type="button" onClick={() => setModalDescartar(true)} className="px-gutter-md py-2.5 rounded border border-light-outline bg-light-surface-container-lowest text-light-on-surface hover:bg-light-surface-container-low font-label text-label-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary">Cancelar</button>
          <button id="btn-salvar" type="button" disabled={salvando} onClick={() => simularSalvamento()} className="inline-flex items-center gap-gutter-sm px-gutter-lg py-2.5 rounded bg-light-primary text-light-on-primary hover:bg-light-primary-container font-label text-label-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary focus-visible:ring-offset-2 disabled:opacity-75 disabled:cursor-wait">
            <span id="btn-salvar-icon" className="material-symbols-outlined text-[18px]" aria-hidden="true">save</span>
            <span id="btn-salvar-text">{salvando ? 'Salvando...' : 'Salvar paciente'}</span>
          </button>
        </div>
      </div>
      {/* Toast de Sucesso (exibido após gravação) */}
      <div id="toast-sucesso" role="status" className={`${salvo ? '' : 'hidden '}rounded-md border border-success bg-success-container text-on-success-container px-gutter-md py-3 flex items-center justify-between`}>
        <div className="flex items-center gap-gutter-sm">
          <span className="material-symbols-outlined text-[20px]" aria-hidden="true">check_circle</span>
          <span className="font-label text-label-lg">Cadastro salvo com sucesso! Os dados do paciente foram atualizados.</span>
        </div>
        <button type="button" onClick={() => setSalvo(false)} aria-label="Fechar aviso" className="p-1 rounded hover:bg-success/10">
          <span className="material-symbols-outlined text-[18px]" aria-hidden="true">close</span>
        </button>
      </div>
      {/* Abas do Cadastro */}
      <div data-component-id="tabs-with-icon" data-component-type="tabs" data-component-variant="with-icon" className="bg-light-surface-container-lowest rounded-md border border-light-outline-variant">
        <div role="tablist" aria-label="Seções do cadastro do paciente" className="flex flex-wrap border-b border-light-outline-variant px-gutter-md gap-gutter-sm">
          <button role="tab" id="tab-identificacao" aria-selected={aba === 'identificacao'} aria-controls="panel-identificacao" tabIndex={aba === 'identificacao' ? 0 : -1} onClick={() => switchTab('identificacao')} className={`tab-btn inline-flex items-center gap-gutter-sm px-gutter-md py-3.5 border-b-2 font-label text-label-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary ${aba === 'identificacao' ? 'border-light-primary text-light-primary' : 'border-transparent text-light-on-surface-variant'}`}>
            <span className="material-symbols-outlined text-[18px]" aria-hidden="true">badge</span>
            <span>Identificação</span>
          </button>
          <button role="tab" id="tab-telefones" aria-selected={aba === 'telefones'} aria-controls="panel-telefones" tabIndex={aba === 'telefones' ? 0 : -1} onClick={() => switchTab('telefones')} className={`tab-btn inline-flex items-center gap-gutter-sm px-gutter-md py-3.5 border-b-2 hover:text-light-on-surface font-label text-label-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary ${aba === 'telefones' ? 'border-light-primary text-light-primary' : 'border-transparent text-light-on-surface-variant'}`}>
            <span className="material-symbols-outlined text-[18px]" aria-hidden="true">call</span>
            <span>Telefones (2)</span>
          </button>
          <button role="tab" id="tab-enderecos" aria-selected={aba === 'enderecos'} aria-controls="panel-enderecos" tabIndex={aba === 'enderecos' ? 0 : -1} onClick={() => switchTab('enderecos')} className={`tab-btn inline-flex items-center gap-gutter-sm px-gutter-md py-3.5 border-b-2 hover:text-light-on-surface font-label text-label-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary ${aba === 'enderecos' ? 'border-light-primary text-light-primary' : 'border-transparent text-light-on-surface-variant'}`}>
            <span className="material-symbols-outlined text-[18px]" aria-hidden="true">home</span>
            <span>Endereços (1)</span>
          </button>
          <button role="tab" id="tab-familia" aria-selected={aba === 'familia'} aria-controls="panel-familia" tabIndex={aba === 'familia' ? 0 : -1} onClick={() => switchTab('familia')} className={`tab-btn inline-flex items-center gap-gutter-sm px-gutter-md py-3.5 border-b-2 hover:text-light-on-surface font-label text-label-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary ${aba === 'familia' ? 'border-light-primary text-light-primary' : 'border-transparent text-light-on-surface-variant'}`}>
            <span className="material-symbols-outlined text-[18px]" aria-hidden="true">family_restroom</span>
            <span>Família (2)</span>
          </button>
        </div>
        {/* Painel 1: Identificação */}
        <div role="tabpanel" id="panel-identificacao" aria-labelledby="tab-identificacao" className={`${aba === 'identificacao' ? '' : 'hidden '}p-gutter-lg flex flex-col gap-gutter-lg`}>
          <div className="grid grid-cols-1 md:grid-cols-12 gap-gutter-md">
            <div className="md:col-span-3 flex flex-col gap-gutter-xs">
              <label htmlFor="num-cadastro" className="font-label text-label-md text-light-on-surface">Nº cadastro <span className="text-light-error">*</span></label>
              <input id="num-cadastro" type="text" defaultValue="00142" className="w-full px-3 py-2 rounded border border-light-outline font-mono text-mono-md text-light-on-surface focus:outline-none focus:border-light-primary focus:ring-2 focus:ring-light-primary/20" />
              <span className="font-body text-body-sm text-light-on-surface-variant">Validado automaticamente contra duplicidade.</span>
            </div>
            <div className="md:col-span-6 flex flex-col gap-gutter-xs">
              <label htmlFor="nome-paciente" className="font-label text-label-md text-light-on-surface">Nome completo <span className="text-light-error">*</span></label>
              <input id="nome-paciente" type="text" defaultValue="Maria Aparecida da Silva" className="w-full px-3 py-2 rounded border border-light-outline font-body text-body-md text-light-on-surface focus:outline-none focus:border-light-primary focus:ring-2 focus:ring-light-primary/20" />
            </div>
            <div className="md:col-span-3 flex flex-col gap-gutter-xs">
              <label htmlFor="data-nasc" className="font-label text-label-md text-light-on-surface">Data de nascimento <span className="text-light-error">*</span></label>
              <input id="data-nasc" type="text" defaultValue="14/03/1972" placeholder="DD/MM/AAAA" className="w-full px-3 py-2 rounded border border-light-outline font-mono text-mono-md text-light-on-surface focus:outline-none focus:border-light-primary focus:ring-2 focus:ring-light-primary/20" />
            </div>
            <div className="md:col-span-3 flex flex-col gap-gutter-xs">
              <label htmlFor="rg-paciente" className="font-label text-label-md text-light-on-surface">RG</label>
              <input id="rg-paciente" type="text" defaultValue="24.819.302-1" className="w-full px-3 py-2 rounded border border-light-outline font-mono text-mono-md text-light-on-surface focus:outline-none focus:border-light-primary focus:ring-2 focus:ring-light-primary/20" />
            </div>
            <div className="md:col-span-3 flex flex-col gap-gutter-xs">
              <label htmlFor="cpf-paciente" className="font-label text-label-md text-light-on-surface">CPF</label>
              <input id="cpf-paciente" type="text" defaultValue="328.491.028-44" aria-invalid="true" aria-describedby="cpf-dup-error" className="w-full px-3 py-2 rounded border-2 border-light-error font-mono text-mono-md text-light-on-surface focus:outline-none focus:ring-2 focus:ring-light-error/25" />
              <span id="cpf-dup-error" role="alert" className="inline-flex items-center gap-1 font-body text-body-sm text-light-error">
                <span className="material-symbols-outlined text-[14px]" aria-hidden="true">error</span>
                <span>Exemplo de validação: CPF já cadastrado em outro prontuário.</span>
              </span>
            </div>
            <div className="md:col-span-3 flex flex-col gap-gutter-xs">
              <label htmlFor="genero" className="font-label text-label-md text-light-on-surface">Gênero</label>
              <select id="genero" className="w-full px-3 py-2 rounded border border-light-outline font-body text-body-md text-light-on-surface focus:outline-none focus:border-light-primary focus:ring-2 focus:ring-light-primary/20" defaultValue="Feminino">
                <option>Feminino</option>
                <option>Masculino</option>
                <option>Outro</option>
                <option>Não informado</option>
              </select>
            </div>
            <div className="md:col-span-3 flex flex-col gap-gutter-xs">
              <label htmlFor="estado-civil" className="font-label text-label-md text-light-on-surface">Estado civil</label>
              <select id="estado-civil" className="w-full px-3 py-2 rounded border border-light-outline font-body text-body-md text-light-on-surface focus:outline-none focus:border-light-primary focus:ring-2 focus:ring-light-primary/20" defaultValue="Casado(a)">
                <option>Solteiro(a)</option>
                <option>Casado(a)</option>
                <option>Divorciado(a)</option>
                <option>Viúvo(a)</option>
              </select>
            </div>
            <div className="md:col-span-4 flex flex-col gap-gutter-xs">
              <label htmlFor="profissao" className="font-label text-label-md text-light-on-surface">Profissão</label>
              <select id="profissao" className="w-full px-3 py-2 rounded border border-light-outline font-body text-body-md text-light-on-surface focus:outline-none focus:border-light-primary focus:ring-2 focus:ring-light-primary/20" defaultValue="Costureira">
                <option>Costureira</option>
                <option>Auxiliar de serviços gerais</option>
                <option>Aposentado(a)</option>
                <option>Autônomo(a)</option>
              </select>
            </div>
            <div className="md:col-span-3 flex flex-col gap-gutter-xs">
              <label htmlFor="remuneracao" className="font-label text-label-md text-light-on-surface">Remuneração (R$)</label>
              <input id="remuneracao" type="text" defaultValue="R$ 1.412,00" className="w-full px-3 py-2 rounded border border-light-outline font-mono text-mono-md tabular-nums text-light-on-surface focus:outline-none focus:border-light-primary focus:ring-2 focus:ring-light-primary/20" />
            </div>
            <div className="md:col-span-5 flex flex-col gap-gutter-xs">
              <label htmlFor="local-trabalho" className="font-label text-label-md text-light-on-surface">Local de trabalho</label>
              <input id="local-trabalho" type="text" defaultValue="Trabalho autônomo em domicílio" className="w-full px-3 py-2 rounded border border-light-outline font-body text-body-md text-light-on-surface focus:outline-none focus:border-light-primary focus:ring-2 focus:ring-light-primary/20" />
            </div>
            <div className="md:col-span-12 pt-2">
              <label className="inline-flex items-center gap-gutter-sm cursor-pointer">
                <input type="checkbox" defaultChecked className="w-4 h-4 rounded-sm border-light-outline text-light-primary focus:ring-2 focus:ring-light-primary/30" />
                <span className="font-label text-label-lg text-light-on-surface">Cadastro Ativo</span>
                <span className="font-body text-body-sm text-light-on-surface-variant">(desmarque para inativar sem excluir o histórico)</span>
              </label>
            </div>
          </div>
        </div>
        {/* Painel 2: Telefones */}
        <div role="tabpanel" id="panel-telefones" aria-labelledby="tab-telefones" className={`${aba === 'telefones' ? '' : 'hidden '}p-gutter-lg flex flex-col gap-gutter-md`}>
          <div className="flex items-center justify-between">
            <p className="font-body text-body-md text-light-on-surface-variant">Apenas um telefone pode ser marcado como <strong>Principal</strong>.</p>
            <button type="button" className="inline-flex items-center gap-1.5 px-3 py-2 rounded bg-light-primary-tint text-light-on-primary-tint hover:bg-light-secondary-container font-label text-label-md">
              <span className="material-symbols-outlined text-[18px]" aria-hidden="true">add</span>
              <span>Adicionar telefone</span>
            </button>
          </div>
          <table className="w-full text-left border border-light-outline-variant rounded overflow-hidden">
            <thead className="bg-light-surface-container-low border-b border-light-outline-variant">
              <tr>
                <th className="px-gutter-md py-2.5 font-label text-label-md text-light-on-surface-variant">Sequência</th>
                <th className="px-gutter-md py-2.5 font-label text-label-md text-light-on-surface-variant">Número</th>
                <th className="px-gutter-md py-2.5 font-label text-label-md text-light-on-surface-variant">Tipo</th>
                <th className="px-gutter-md py-2.5 font-label text-label-md text-light-on-surface-variant">Principal</th>
                <th className="px-gutter-md py-2.5 text-right font-label text-label-md text-light-on-surface-variant">Ações</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-light-outline-variant/60">
              <tr>
                <td className="px-gutter-md py-2.5 font-mono text-mono-md">1</td>
                <td className="px-gutter-md py-2.5 font-mono text-mono-md">(16) 99142-8830</td>
                <td className="px-gutter-md py-2.5 font-body text-body-md">Celular / WhatsApp</td>
                <td className="px-gutter-md py-2.5">
                  <input type="radio" name="tel-principal" defaultChecked aria-label="Telefone principal" className="text-light-primary focus:ring-light-primary" />
                  <span className="font-label text-label-sm text-light-primary ml-1">Principal</span>
                </td>
                <td className="px-gutter-md py-2.5 text-right">
                  <button type="button" className="text-light-error font-label text-label-md hover:underline">Remover</button>
                </td>
              </tr>
              <tr>
                <td className="px-gutter-md py-2.5 font-mono text-mono-md">2</td>
                <td className="px-gutter-md py-2.5 font-mono text-mono-md">(16) 3321-4091</td>
                <td className="px-gutter-md py-2.5 font-body text-body-md">Recado (Vizinha)</td>
                <td className="px-gutter-md py-2.5">
                  <input type="radio" name="tel-principal" aria-label="Marcar como principal" className="text-light-primary focus:ring-light-primary" />
                </td>
                <td className="px-gutter-md py-2.5 text-right">
                  <button type="button" className="text-light-error font-label text-label-md hover:underline">Remover</button>
                </td>
              </tr>
            </tbody>
          </table>
        </div>
        {/* Painel 3: Endereços */}
        <div role="tabpanel" id="panel-enderecos" aria-labelledby="tab-enderecos" className={`${aba === 'enderecos' ? '' : 'hidden '}p-gutter-lg flex flex-col gap-gutter-md`}>
          <div className="grid grid-cols-1 md:grid-cols-12 gap-gutter-md">
            <div className="md:col-span-2 flex flex-col gap-gutter-xs">
              <label className="font-label text-label-md text-light-on-surface">Estado</label>
              <select className="w-full px-3 py-2 rounded border border-light-outline font-body text-body-md" defaultValue="SP">
                <option>SP</option>
                <option>MG</option>
              </select>
            </div>
            <div className="md:col-span-5 flex flex-col gap-gutter-xs">
              <label className="font-label text-label-md text-light-on-surface">Município <span className="text-light-error">*</span></label>
              <input type="text" defaultValue="Ribeirão Preto" className="w-full px-3 py-2 rounded border border-light-outline font-body text-body-md" />
            </div>
            <div className="md:col-span-3 flex flex-col gap-gutter-xs">
              <label className="font-label text-label-md text-light-on-surface">CEP <span className="text-light-error">*</span></label>
              <input type="text" defaultValue="14050-210" className="w-full px-3 py-2 rounded border border-light-outline font-mono text-mono-md" />
            </div>
            <div className="md:col-span-2 flex items-end pb-2">
              <label className="inline-flex items-center gap-2">
                <input type="checkbox" defaultChecked className="w-4 h-4 rounded-sm text-light-primary" />
                <span className="font-label text-label-md">Principal</span>
              </label>
            </div>
            <div className="md:col-span-6 flex flex-col gap-gutter-xs">
              <label className="font-label text-label-md text-light-on-surface">Rua <span className="text-light-error">*</span></label>
              <input type="text" defaultValue="Rua das Palmeiras" className="w-full px-3 py-2 rounded border border-light-outline font-body text-body-md" />
            </div>
            <div className="md:col-span-2 flex flex-col gap-gutter-xs">
              <label className="font-label text-label-md text-light-on-surface">Número <span className="text-light-error">*</span></label>
              <input type="text" defaultValue="418" className="w-full px-3 py-2 rounded border border-light-outline font-mono text-mono-md" />
            </div>
            <div className="md:col-span-4 flex flex-col gap-gutter-xs">
              <label className="font-label text-label-md text-light-on-surface">Complemento</label>
              <input type="text" defaultValue="Casa dos fundos" className="w-full px-3 py-2 rounded border border-light-outline font-body text-body-md" />
            </div>
            <div className="md:col-span-5 flex flex-col gap-gutter-xs">
              <label className="font-label text-label-md text-light-on-surface">Bairro <span className="text-light-error">*</span></label>
              <input type="text" defaultValue="Vila Tibério" className="w-full px-3 py-2 rounded border border-light-outline font-body text-body-md" />
            </div>
            <div className="md:col-span-7 flex flex-col gap-gutter-xs">
              <label className="font-label text-label-md text-light-on-surface">Referência</label>
              <input type="text" defaultValue="Próximo à Escola Estadual Guimarães Rosa" className="w-full px-3 py-2 rounded border border-light-outline font-body text-body-md" />
            </div>
          </div>
        </div>
        {/* Painel 4: Família */}
        <div role="tabpanel" id="panel-familia" aria-labelledby="tab-familia" className={`${aba === 'familia' ? '' : 'hidden '}p-gutter-lg flex flex-col gap-gutter-md`}>
          <div className="flex items-center justify-between">
            <p className="font-body text-body-md text-light-on-surface-variant">Composição familiar e responsáveis legais do paciente.</p>
            <button type="button" onClick={() => setModalMembro(true)} className="inline-flex items-center gap-1.5 px-4 py-2 rounded bg-light-primary text-light-on-primary hover:bg-light-primary-container font-label text-label-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary">
              <span className="material-symbols-outlined text-[18px]" aria-hidden="true">person_add</span>
              <span>Adicionar membro</span>
            </button>
          </div>
          <table className="w-full text-left border border-light-outline-variant rounded overflow-hidden">
            <thead className="bg-light-surface-container-low border-b border-light-outline-variant">
              <tr>
                <th className="px-gutter-md py-2.5 font-label text-label-md text-light-on-surface-variant">Nome</th>
                <th className="px-gutter-md py-2.5 font-label text-label-md text-light-on-surface-variant">Parentesco</th>
                <th className="px-gutter-md py-2.5 font-label text-label-md text-light-on-surface-variant">Profissão</th>
                <th className="px-gutter-md py-2.5 font-label text-label-md text-light-on-surface-variant">Renda (R$)</th>
                <th className="px-gutter-md py-2.5 font-label text-label-md text-light-on-surface-variant">Responsável legal</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-light-outline-variant/60">
              <tr>
                <td className="px-gutter-md py-3 font-body text-body-md font-bold">João Batista da Silva</td>
                <td className="px-gutter-md py-3 font-body text-body-md">Cônjuge</td>
                <td className="px-gutter-md py-3 font-body text-body-md">Pedreiro</td>
                <td className="px-gutter-md py-3 font-mono text-mono-md tabular-nums">R$ 1.850,00</td>
                <td className="px-gutter-md py-3">
                  <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-success-container text-on-success-container font-label text-label-sm">Sim</span>
                </td>
              </tr>
              <tr>
                <td className="px-gutter-md py-3 font-body text-body-md font-bold">Lucas Henrique da Silva</td>
                <td className="px-gutter-md py-3 font-body text-body-md">Filho</td>
                <td className="px-gutter-md py-3 font-body text-body-md">Estudante</td>
                <td className="px-gutter-md py-3 font-mono text-mono-md tabular-nums">R$ 0,00</td>
                <td className="px-gutter-md py-3 font-body text-body-md text-light-on-surface-variant">Não</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </main>

    <div id="modal-membro" role="dialog" aria-modal="true" aria-labelledby="modal-membro-title" className={`${modalMembro ? '' : 'hidden '}fixed inset-0 z-50 bg-light-scrim/50 flex items-center justify-center p-gutter-md overflow-y-auto`}>
      <div className="bg-light-surface-container-lowest rounded-md border border-light-outline-variant max-w-3xl w-full p-gutter-lg flex flex-col gap-gutter-md my-auto">
        <div className="flex items-center justify-between border-b border-light-outline-variant pb-3">
          <h2 id="modal-membro-title" className="font-headline text-headline-sm text-light-on-surface">Adicionar Membro Familiar</h2>
          <button type="button" onClick={() => setModalMembro(false)} aria-label="Fechar modal" className="p-1 rounded hover:bg-light-surface-container-low">
            <span className="material-symbols-outlined text-[20px]" aria-hidden="true">close</span>
          </button>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-12 gap-gutter-md">
          <div className="md:col-span-6 flex flex-col gap-1">
            <label className="font-label text-label-md">Nome completo <span className="text-light-error">*</span></label>
            <input type="text" placeholder="Nome do familiar" className="px-3 py-2 rounded border border-light-outline text-body-md" />
          </div>
          <div className="md:col-span-3 flex flex-col gap-1">
            <label className="font-label text-label-md">Parentesco <span className="text-light-error">*</span></label>
            <select className="px-3 py-2 rounded border border-light-outline text-body-md">
              <option>Cônjuge</option>
              <option>Filho(a)</option>
              <option>Mãe / Pai</option>
              <option>Irmão(ã)</option>
            </select>
          </div>
          <div className="md:col-span-3 flex flex-col gap-1">
            <label className="font-label text-label-md">Gênero</label>
            <select className="px-3 py-2 rounded border border-light-outline text-body-md">
              <option>Feminino</option>
              <option>Masculino</option>
              <option>Outro</option>
            </select>
          </div>
          <div className="md:col-span-4 flex flex-col gap-1">
            <label className="font-label text-label-md">Escolaridade</label>
            <select className="px-3 py-2 rounded border border-light-outline text-body-md">
              <option>Ensino Fundamental Completo</option>
              <option>Ensino Médio Completo</option>
              <option>Ensino Superior</option>
            </select>
          </div>
          <div className="md:col-span-4 flex flex-col gap-1">
            <label className="font-label text-label-md">Profissão</label>
            <input type="text" placeholder="Ex.: Pedreiro" className="px-3 py-2 rounded border border-light-outline text-body-md" />
          </div>
          <div className="md:col-span-4 flex flex-col gap-1">
            <label className="font-label text-label-md">Renda (R$)</label>
            <input type="text" placeholder="R$ 0,00" className="px-3 py-2 rounded border border-light-outline font-mono text-mono-md" />
          </div>
          <div className="md:col-span-4 flex flex-col gap-1">
            <label className="font-label text-label-md">RG</label>
            <input type="text" className="px-3 py-2 rounded border border-light-outline font-mono text-mono-md" />
          </div>
          <div className="md:col-span-4 flex flex-col gap-1">
            <label className="font-label text-label-md">CPF</label>
            <input type="text" placeholder="000.000.000-00" className="px-3 py-2 rounded border border-light-outline font-mono text-mono-md" />
          </div>
          <div className="md:col-span-4 flex flex-col gap-1">
            <label className="font-label text-label-md">Nacionalidade</label>
            <input type="text" defaultValue="Brasileira" className="px-3 py-2 rounded border border-light-outline text-body-md" />
          </div>
          <div className="md:col-span-12">
            <label className="inline-flex items-center gap-2 cursor-pointer">
              <input type="checkbox" className="w-4 h-4 rounded-sm text-light-primary" />
              <span className="font-label text-label-md">Responsável legal pelo paciente</span>
            </label>
          </div>
          <div className="md:col-span-12 border-t border-light-outline-variant pt-3">
            <span className="font-label text-label-md block mb-2">Telefones do familiar (Sequência, Número, Tipo, Principal)</span>
            <div className="grid grid-cols-12 gap-2 items-center bg-light-surface-container-low p-2 rounded">
              <span className="col-span-1 font-mono text-mono-md text-center">1</span>
              <input type="text" placeholder="(00) 00000-0000" className="col-span-5 px-2.5 py-1.5 rounded border border-light-outline font-mono text-mono-md" />
              <select className="col-span-3 px-2.5 py-1.5 rounded border border-light-outline text-body-sm">
                <option>Celular</option>
                <option>Fixo</option>
              </select>
              <label className="col-span-3 inline-flex items-center gap-1.5 text-body-sm"><input type="radio" name="fam-tel" defaultChecked className="text-light-primary" /> Principal</label>
            </div>
          </div>
        </div>
        <div className="flex justify-end gap-gutter-sm border-t border-light-outline-variant pt-3">
          <button type="button" onClick={() => setModalMembro(false)} className="px-4 py-2 rounded border border-light-outline font-label text-label-lg">Cancelar</button>
          <button type="button" onClick={() => setModalMembro(false)} className="px-4 py-2 rounded bg-light-primary text-light-on-primary font-label text-label-lg">Salvar membro</button>
        </div>
      </div>
    </div>

    <div id="modal-descartar" role="dialog" aria-modal="true" className={`${modalDescartar ? '' : 'hidden '}fixed inset-0 z-50 bg-light-scrim/50 flex items-center justify-center p-gutter-md`}>
      <div className="bg-light-surface-container-lowest rounded-md border border-light-outline-variant max-w-md w-full p-gutter-lg flex flex-col gap-gutter-md">
        <h2 className="font-headline text-headline-sm text-light-on-surface">Descartar alterações?</h2>
        <p className="font-body text-body-md text-light-on-surface-variant">Você fez alterações neste cadastro que ainda não foram salvas. Deseja sair sem salvar?</p>
        <div className="flex justify-end gap-gutter-sm">
          <button type="button" onClick={() => setModalDescartar(false)} className="px-4 py-2 rounded border border-light-outline font-label text-label-lg">Continuar editando</button>
          <button type="button" onClick={() => navigate('/pacientes')} className="px-4 py-2 rounded bg-light-error text-light-on-error font-label text-label-lg">Descartar e sair</button>
        </div>
      </div>
    </div>
    </>
  );
}
