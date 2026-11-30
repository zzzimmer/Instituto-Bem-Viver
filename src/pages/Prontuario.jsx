import { useState } from 'react';
import { useNavigate } from 'react-router-dom';

export default function Prontuario() {
  const navigate = useNavigate();
  const [aba, setAba] = useState('tratamentos');
  const [descAcomp, setDescAcomp] = useState('');
  const switchProntuarioTab = (nome) => setAba(nome);

  return (
    <>
    <main className="flex-1 p-gutter-lg flex flex-col gap-gutter-lg max-w-[1150px]">
      {/* Cabeçalho do Prontuário */}
      <section aria-label="Resumo do paciente" className="bg-light-surface-container-lowest rounded-md border border-light-outline-variant p-gutter-lg flex flex-wrap items-center justify-between gap-gutter-md">
        <div className="flex items-center gap-gutter-md">
          <div className="w-14 h-14 rounded-full bg-light-primary-tint text-light-primary flex items-center justify-center font-headline text-headline-md shrink-0">MA</div>
          <div>
            <div className="flex flex-wrap items-center gap-gutter-sm">
              <h1 className="font-headline text-headline-lg text-light-on-surface">Maria Aparecida da Silva</h1>
              <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-success-container text-on-success-container font-label text-label-sm">
                <span className="material-symbols-outlined text-[14px]" aria-hidden="true">check_circle</span>
                <span>Ativo</span>
              </span>
            </div>
            <div className="flex flex-wrap items-center gap-gutter-md mt-1 font-body text-body-md text-light-on-surface-variant">
              <span>Nº cadastro: <strong className="font-mono text-mono-md text-light-on-surface">00142</strong></span>
              <span aria-hidden="true">•</span>
              <span>Idade: <strong className="text-light-on-surface">54 anos</strong> (14/03/1972)</span>
              <span aria-hidden="true">•</span>
              <span>Telefone: <strong className="font-mono text-mono-md text-light-on-surface">(16) 99142-8830</strong></span>
            </div>
          </div>
        </div>
        <button type="button" onClick={() => navigate("/pacientes/novo")} className="inline-flex items-center gap-1.5 px-4 py-2 rounded border border-light-outline bg-light-surface-container-lowest text-light-primary hover:bg-light-primary-tint font-label text-label-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary">
          <span className="material-symbols-outlined text-[18px]" aria-hidden="true">edit</span>
          <span>Editar cadastro</span>
        </button>
      </section>
      {/* Abas do Prontuário */}
      <div className="bg-light-surface-container-lowest rounded-md border border-light-outline-variant">
        <div role="tablist" aria-label="Seções do prontuário" className="flex flex-wrap border-b border-light-outline-variant px-gutter-md gap-gutter-sm">
          <button role="tab" id="tab-tratamentos" aria-selected={aba === 'tratamentos'} aria-controls="panel-tratamentos" tabIndex={aba === 'tratamentos' ? 0 : -1} onClick={() => switchProntuarioTab('tratamentos')} className={`ptab-btn inline-flex items-center gap-gutter-sm px-gutter-md py-3.5 border-b-2 font-label text-label-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary ${aba === 'tratamentos' ? 'border-light-primary text-light-primary' : 'border-transparent text-light-on-surface-variant'}`}>
            <span className="material-symbols-outlined text-[18px]" aria-hidden="true">medical_services</span>
            <span>Tratamentos (2)</span>
          </button>
          <button role="tab" id="tab-evolucoes" aria-selected={aba === 'evolucoes'} aria-controls="panel-evolucoes" tabIndex={aba === 'evolucoes' ? 0 : -1} onClick={() => switchProntuarioTab('evolucoes')} className={`ptab-btn inline-flex items-center gap-gutter-sm px-gutter-md py-3.5 border-b-2 hover:text-light-on-surface font-label text-label-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary ${aba === 'evolucoes' ? 'border-light-primary text-light-primary' : 'border-transparent text-light-on-surface-variant'}`}>
            <span className="material-symbols-outlined text-[18px]" aria-hidden="true">timeline</span>
            <span>Evoluções da Enfermidade</span>
          </button>
          <button role="tab" id="tab-acompanhamentos" aria-selected={aba === 'acompanhamentos'} aria-controls="panel-acompanhamentos" tabIndex={aba === 'acompanhamentos' ? 0 : -1} onClick={() => switchProntuarioTab('acompanhamentos')} className={`ptab-btn inline-flex items-center gap-gutter-sm px-gutter-md py-3.5 border-b-2 hover:text-light-on-surface font-label text-label-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary ${aba === 'acompanhamentos' ? 'border-light-primary text-light-primary' : 'border-transparent text-light-on-surface-variant'}`}>
            <span className="material-symbols-outlined text-[18px]" aria-hidden="true">clinical_notes</span>
            <span>Acompanhamentos Gerais</span>
          </button>
        </div>
        {/* Aba 1: Tratamentos */}
        <div role="tabpanel" id="panel-tratamentos" aria-labelledby="tab-tratamentos" className={`${aba === 'tratamentos' ? '' : 'hidden '}p-gutter-lg flex flex-col gap-gutter-md`}>
          <div className="flex flex-wrap items-center justify-between gap-gutter-sm">
            <p className="font-body text-body-md text-light-on-surface-variant">Enfermidades vinculadas a este paciente. Selecione um tratamento para registrar ou ver suas evoluções.</p>
            <button type="button" className="inline-flex items-center gap-1.5 px-4 py-2 rounded bg-light-primary text-light-on-primary hover:bg-light-primary-container font-label text-label-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary">
              <span className="material-symbols-outlined text-[18px]" aria-hidden="true">add</span>
              <span>Vincular enfermidade</span>
            </button>
          </div>
          <table className="w-full text-left border border-light-outline-variant rounded overflow-hidden">
            <thead className="bg-light-surface-container-low border-b border-light-outline-variant">
              <tr>
                <th className="px-gutter-md py-2.5 font-label text-label-md text-light-on-surface-variant">Descrição da enfermidade</th>
                <th className="px-gutter-md py-2.5 font-label text-label-md text-light-on-surface-variant">CID</th>
                <th className="px-gutter-md py-2.5 font-label text-label-md text-light-on-surface-variant">Início</th>
                <th className="px-gutter-md py-2.5 font-label text-label-md text-light-on-surface-variant">Fim</th>
                <th className="px-gutter-md py-2.5 font-label text-label-md text-light-on-surface-variant">Status</th>
                <th className="px-gutter-md py-2.5 text-right font-label text-label-md text-light-on-surface-variant">Ação</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-light-outline-variant/60">
              <tr className="hover:bg-light-surface-container-low/60">
                <td className="px-gutter-md py-3 font-body text-body-md font-bold">Neoplasia maligna da mama</td>
                <td className="px-gutter-md py-3 font-mono text-mono-md">C50.9</td>
                <td className="px-gutter-md py-3 font-mono text-mono-md tabular-nums">12/04/2026</td>
                <td className="px-gutter-md py-3 font-mono text-mono-md text-light-on-surface-variant">—</td>
                <td className="px-gutter-md py-3">
                  <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-info-container text-on-info-container font-label text-label-sm">
                    <span className="material-symbols-outlined text-[14px]" aria-hidden="true">medical_services</span>
                    <span>Em tratamento</span>
                  </span>
                </td>
                <td className="px-gutter-md py-3 text-right">
                  <button type="button" onClick={() => switchProntuarioTab('evolucoes')} className="font-label text-label-md text-light-primary hover:underline">Ver evoluções</button>
                </td>
              </tr>
              <tr className="hover:bg-light-surface-container-low/60">
                <td className="px-gutter-md py-3 font-body text-body-md font-bold">Hipertensão essencial (primária)</td>
                <td className="px-gutter-md py-3 font-mono text-mono-md">I10</td>
                <td className="px-gutter-md py-3 font-mono text-mono-md tabular-nums">05/01/2025</td>
                <td className="px-gutter-md py-3 font-mono text-mono-md tabular-nums">10/11/2025</td>
                <td className="px-gutter-md py-3">
                  <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-success-container text-on-success-container font-label text-label-sm">
                    <span className="material-symbols-outlined text-[14px]" aria-hidden="true">check_circle</span>
                    <span>Concluído</span>
                  </span>
                </td>
                <td className="px-gutter-md py-3 text-right">
                  <button type="button" onClick={() => switchProntuarioTab('evolucoes')} className="font-label text-label-md text-light-primary hover:underline">Ver evoluções</button>
                </td>
              </tr>
            </tbody>
          </table>
        </div>
        {/* Aba 2: Evoluções (pertencem a uma enfermidade) */}
        <div role="tabpanel" id="panel-evolucoes" aria-labelledby="tab-evolucoes" className={`${aba === 'evolucoes' ? '' : 'hidden '}p-gutter-lg flex flex-col gap-gutter-md`}>
          <div className="rounded bg-info-container text-on-info-container px-gutter-md py-2.5 flex items-center gap-gutter-sm font-body text-body-md">
            <span className="material-symbols-outlined text-[20px] shrink-0" aria-hidden="true">info</span>
            <span><strong>Evoluções pertencem a uma enfermidade específica.</strong> Selecione o tratamento abaixo para visualizar ou registrar sua linha do tempo.</span>
          </div>
          <div className="flex flex-wrap items-end justify-between gap-gutter-md">
            <div className="flex flex-col gap-1 min-w-[320px]">
              <label htmlFor="select-tratamento" className="font-label text-label-md text-light-on-surface">Tratamento selecionado</label>
              <select id="select-tratamento" className="px-3 py-2 rounded border border-light-outline bg-light-surface-container-lowest font-body text-body-md" defaultValue="Neoplasia maligna da mama (CID C50.9) — Em tratamento">
                <option>Neoplasia maligna da mama (CID C50.9) — Em tratamento</option>
                <option>Hipertensão essencial (CID I10) — Concluído</option>
              </select>
            </div>
            <button type="button" className="inline-flex items-center gap-1.5 px-4 py-2 rounded bg-light-primary text-light-on-primary hover:bg-light-primary-container font-label text-label-lg">
              <span className="material-symbols-outlined text-[18px]" aria-hidden="true">add</span>
              <span>Nova evolução</span>
            </button>
          </div>
          {/* Linha do tempo de Evoluções */}
          <div className="flex flex-col gap-gutter-sm border-l-2 border-light-primary/30 pl-gutter-md ml-2">
            <article className="bg-light-surface-container-low rounded-md p-gutter-md border border-light-outline-variant/60">
              <div className="flex flex-wrap items-center justify-between gap-2 mb-1">
                <div className="flex items-center gap-gutter-sm">
                  <span className="px-2 py-0.5 rounded bg-light-primary-tint text-light-on-primary-tint font-mono text-mono-md">Seq. #02</span>
                  <span className="font-mono text-mono-md tabular-nums text-light-on-surface">18/11/2026</span>
                </div>
                <span className="font-body text-body-sm text-light-on-surface-variant">Registrado por: <strong>Dr. Marcos Vinícius</strong></span>
              </div>
              <p className="font-body text-body-md text-light-on-surface">Paciente compareceu após 4ª sessão de quimioterapia apresentando boa tolerância, sem febre. Encaminhada para acompanhamento nutricional de suporte.</p>
            </article>
            <article className="bg-light-surface-container-low rounded-md p-gutter-md border border-light-outline-variant/60">
              <div className="flex flex-wrap items-center justify-between gap-2 mb-1">
                <div className="flex items-center gap-gutter-sm">
                  <span className="px-2 py-0.5 rounded bg-light-primary-tint text-light-on-primary-tint font-mono text-mono-md">Seq. #01</span>
                  <span className="font-mono text-mono-md tabular-nums text-light-on-surface">12/04/2026</span>
                </div>
                <span className="font-body text-body-sm text-light-on-surface-variant">Registrado por: <strong>Dra. Camila Nogueira</strong></span>
              </div>
              <p className="font-body text-body-md text-light-on-surface">Início do acompanhamento oncológico na instituição com entrega de guia de transporte social.</p>
            </article>
          </div>
        </div>
        {/* Aba 3: Acompanhamentos Gerais (pertencem ao paciente, limite 500 caracteres) */}
        <div role="tabpanel" id="panel-acompanhamentos" aria-labelledby="tab-acompanhamentos" className={`${aba === 'acompanhamentos' ? '' : 'hidden '}p-gutter-lg flex flex-col gap-gutter-md`}>
          <div className="rounded bg-light-primary-tint text-light-on-primary-tint px-gutter-md py-2.5 flex items-center gap-gutter-sm font-body text-body-md">
            <span className="material-symbols-outlined text-[20px] shrink-0" aria-hidden="true">person</span>
            <span><strong>Acompanhamentos gerais pertencem ao paciente</strong> (atendimentos sociais, contatos telefônicos ou visitas domiciliares não ligados a uma enfermidade).</span>
          </div>
          {/* Novo acompanhamento geral com contador 0/500 */}
          <div className="bg-light-surface-container-low rounded-md p-gutter-md border border-light-outline-variant flex flex-col gap-gutter-sm">
            <label htmlFor="desc-acomp" className="font-label text-label-md text-light-on-surface">Novo acompanhamento geral <span className="text-light-error">*</span></label>
            <textarea id="desc-acomp" rows="3" maxLength="500" value={descAcomp} onChange={(e) => setDescAcomp(e.target.value)} placeholder="Descreva o atendimento ou orientação realizada (até 500 caracteres)..." className="w-full px-3 py-2 rounded border border-light-outline bg-light-surface-container-lowest font-body text-body-md focus:outline-none focus:border-light-primary focus:ring-2 focus:ring-light-primary/20" />
            <div className="flex items-center justify-between">
              <span id="char-count" className="font-mono text-mono-md text-light-on-surface-variant">{descAcomp.length}/500 caracteres</span>
              <button type="button" className="inline-flex items-center gap-1.5 px-4 py-2 rounded bg-light-primary text-light-on-primary hover:bg-light-primary-container font-label text-label-lg">
                <span className="material-symbols-outlined text-[18px]" aria-hidden="true">add</span>
                <span>Registrar acompanhamento</span>
              </button>
            </div>
          </div>
          {/* Linha do tempo de Acompanhamentos Gerais */}
          <div className="flex flex-col gap-gutter-sm border-l-2 border-light-secondary/40 pl-gutter-md ml-2">
            <article className="bg-light-surface-container-lowest rounded-md p-gutter-md border border-light-outline-variant">
              <div className="flex flex-wrap items-center justify-between gap-2 mb-1">
                <div className="flex items-center gap-gutter-sm">
                  <span className="px-2 py-0.5 rounded bg-light-secondary-container text-light-on-secondary-container font-mono text-mono-md">Seq. #04</span>
                  <span className="font-mono text-mono-md tabular-nums text-light-on-surface">23/11/2026</span>
                </div>
                <span className="font-body text-body-sm text-light-on-surface-variant">Funcionário: <strong>Ana Paula Ribeiro</strong></span>
              </div>
              <p className="font-body text-body-md text-light-on-surface">Contato telefônico realizado para confirmar comparecimento à entrega da cesta básica e atualização do estudo socioeconômico.</p>
            </article>
          </div>
        </div>
      </div>
    </main>
    </>
  );
}
