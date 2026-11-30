import { useState } from 'react';

export default function EstudoSocioeconomico() {
  const [modalRevisao, setModalRevisao] = useState(false);
  const [ciente, setCiente] = useState(true);

  return (
    <>
    <main className="flex-1 p-gutter-lg flex flex-col gap-gutter-lg max-w-[1100px]">
      <div className="flex flex-wrap items-center justify-between gap-gutter-md">
        <div>
          <h1 className="font-headline text-headline-lg text-light-on-surface">Estudo Socioeconômico</h1>
          <p className="font-body text-body-md text-light-on-surface-variant">Registre situação habitacional, encaminhamentos e ciência do paciente.</p>
        </div>
        <button type="button" onClick={() => setModalRevisao(true)} className="inline-flex items-center gap-gutter-sm px-gutter-lg py-2.5 rounded bg-light-primary text-light-on-primary hover:bg-light-primary-container font-label text-label-lg">
          <span className="material-symbols-outlined text-[18px]" aria-hidden="true">fact_check</span>
          <span>Revisar e confirmar estudo</span>
        </button>
      </div>
      {/* Seleção do Paciente */}
      <section className="bg-light-surface-container-lowest rounded-md border border-light-outline-variant p-gutter-md flex flex-col gap-gutter-xs">
        <label htmlFor="sel-paciente" className="font-label text-label-md text-light-on-surface">Paciente selecionado <span className="text-light-error">*</span></label>
        <select id="sel-paciente" className="w-full md:w-1/2 px-3 py-2 rounded border border-light-outline font-body text-body-md" defaultValue="00142 — Maria Aparecida da Silva (CPF 328.491.028-44)">
          <option>00142 — Maria Aparecida da Silva (CPF 328.491.028-44)</option>
          <option>00141 — José Carlos Ferreira (CPF 194.820.315-90)</option>
        </select>
      </section>
      {/* Resumo somente leitura */}
      <section aria-labelledby="resumo-ro-title" className="bg-light-surface-container-low rounded-md border border-light-outline-variant p-gutter-lg grid grid-cols-1 md:grid-cols-3 gap-gutter-md">
        <div>
          <h2 id="resumo-ro-title" className="font-label text-label-md text-light-on-surface-variant uppercase">Identificação (somente leitura)</h2>
          <p className="font-body text-body-md font-bold mt-1">Maria Aparecida da Silva</p>
          <p className="font-body text-body-sm text-light-on-surface-variant">Nasc.: 14/03/1972 (54 anos) • Costureira</p>
          <p className="font-mono text-mono-md text-light-on-surface-variant">Renda: R$ 1.412,00</p>
        </div>
        <div>
          <h3 className="font-label text-label-md text-light-on-surface-variant uppercase">Composição familiar</h3>
          <ul className="font-body text-body-sm text-light-on-surface mt-1 space-y-0.5">
            <li>• João Batista da Silva (Cônjuge) — R$ 1.850,00</li>
            <li>• Lucas Henrique da Silva (Filho) — R$ 0,00</li>
          </ul>
        </div>
        <div>
          <h3 className="font-label text-label-md text-light-on-surface-variant uppercase">Enfermidades vinculadas</h3>
          <ul className="font-body text-body-sm text-light-on-surface mt-1 space-y-0.5">
            <li>• Neoplasia maligna da mama (C50.9)</li>
            <li>• Hipertensão essencial (I10)</li>
          </ul>
        </div>
      </section>
      {/* Situação Habitacional */}
      <section className="bg-light-surface-container-lowest rounded-md border border-light-outline-variant p-gutter-lg flex flex-col gap-gutter-md">
        <div className="flex items-center justify-between">
          <h2 className="font-headline text-headline-sm text-light-on-surface">Situação habitacional</h2>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-12 gap-gutter-sm items-end bg-light-surface-container-low p-3 rounded">
          <div className="md:col-span-3 flex flex-col gap-1">
            <label className="font-label text-label-md">Data <span className="text-light-error">*</span></label>
            <input type="text" defaultValue="23/11/2026" className="px-3 py-2 rounded border border-light-outline font-mono text-mono-md" />
          </div>
          <div className="md:col-span-7 flex flex-col gap-1">
            <label className="font-label text-label-md">Descrição <span className="text-light-error">*</span></label>
            <input type="text" placeholder="Ex.: Casa alugada, 3 cômodos, saneamento básico completo" className="px-3 py-2 rounded border border-light-outline font-body text-body-md" />
          </div>
          <div className="md:col-span-2">
            <button type="button" className="w-full px-3 py-2 rounded bg-light-primary-tint text-light-on-primary-tint hover:bg-light-secondary-container font-label text-label-md">+ Adicionar</button>
          </div>
        </div>
        <div className="divide-y divide-light-outline-variant/60 border border-light-outline-variant rounded">
          <div className="p-3 flex items-center justify-between gap-4">
            <div>
              <span className="font-mono text-mono-md text-light-primary mr-2">15/05/2026</span>
              <span className="font-body text-body-md">Residência alugada (R$ 750,00/mês) em alvenaria, com água encanada e energia elétrica.</span>
            </div>
          </div>
        </div>
      </section>
      {/* Encaminhamentos e Orientações */}
      <section className="bg-light-surface-container-lowest rounded-md border border-light-outline-variant p-gutter-lg flex flex-col gap-gutter-md">
        <h2 className="font-headline text-headline-sm text-light-on-surface">Encaminhamentos e orientações</h2>
        <div className="grid grid-cols-1 md:grid-cols-12 gap-gutter-sm items-end bg-light-surface-container-low p-3 rounded">
          <div className="md:col-span-3 flex flex-col gap-1">
            <label className="font-label text-label-md">Data <span className="text-light-error">*</span></label>
            <input type="text" defaultValue="23/11/2026" className="px-3 py-2 rounded border border-light-outline font-mono text-mono-md" />
          </div>
          <div className="md:col-span-7 flex flex-col gap-1">
            <label className="font-label text-label-md">Descrição <span className="text-light-error">*</span></label>
            <input type="text" placeholder="Ex.: Encaminhada ao CRAS Vila Tibério para atualização do CadÚnico" className="px-3 py-2 rounded border border-light-outline font-body text-body-md" />
          </div>
          <div className="md:col-span-2">
            <button type="button" className="w-full px-3 py-2 rounded bg-light-primary-tint text-light-on-primary-tint hover:bg-light-secondary-container font-label text-label-md">+ Adicionar</button>
          </div>
        </div>
        <div className="divide-y divide-light-outline-variant/60 border border-light-outline-variant rounded">
          <div className="p-3">
            <span className="font-mono text-mono-md text-light-primary mr-2">15/05/2026</span>
            <span className="font-body text-body-md">Orientada sobre solicitação de auxílio-doença junto ao INSS e entrega de documentos.</span>
          </div>
        </div>
      </section>
      {/* Ciência do Paciente */}
      <section className="bg-light-surface-container-lowest rounded-md border border-light-outline-variant p-gutter-lg flex flex-wrap items-center gap-gutter-lg">
        <label className="inline-flex items-center gap-2 cursor-pointer">
          <input id="chk-ciente" type="checkbox" checked={ciente} onChange={(e) => setCiente(e.target.checked)} className="w-4 h-4 rounded-sm text-light-primary" />
          <span className="font-label text-label-lg text-light-on-surface">Paciente ciente das informações e orientações</span>
        </label>
        <div className="flex items-center gap-2">
          <label htmlFor="data-ciencia" className="font-label text-label-md">Data da ciência <span className="text-light-error">*</span></label>
          <input id="data-ciencia" type="text" required={ciente} defaultValue="23/11/2026" className="w-36 px-3 py-2 rounded border border-light-outline font-mono text-mono-md" />
        </div>
      </section>
    </main>

    <div id="modal-revisao" role="dialog" aria-modal="true" className={`${modalRevisao ? '' : 'hidden '}fixed inset-0 z-50 bg-light-scrim/50 flex items-center justify-center p-gutter-md`}>
      <div className="bg-light-surface-container-lowest rounded-md border border-light-outline-variant max-w-lg w-full p-gutter-lg flex flex-col gap-gutter-md">
        <h2 className="font-headline text-headline-sm text-light-on-surface">Revisar e confirmar estudo socioeconômico</h2>
        <div className="bg-light-surface-container-low rounded p-gutter-md flex flex-col gap-2 font-body text-body-md">
          <p><strong>Paciente:</strong> Maria Aparecida da Silva (Nº 00142)</p>
          <p><strong>Funcionário responsável:</strong> Ana Paula Ribeiro</p>
          <p><strong>Ciência do paciente:</strong> Sim — em <span className="font-mono text-mono-md">23/11/2026</span></p>
        </div>
        <div className="flex justify-end gap-gutter-sm">
          <button type="button" onClick={() => setModalRevisao(false)} className="px-4 py-2 rounded border border-light-outline font-label text-label-lg">Voltar e editar</button>
          <button type="button" onClick={() => setModalRevisao(false)} className="px-4 py-2 rounded bg-light-primary text-light-on-primary font-label text-label-lg">Confirmar e salvar</button>
        </div>
      </div>
    </div>
    </>
  );
}
