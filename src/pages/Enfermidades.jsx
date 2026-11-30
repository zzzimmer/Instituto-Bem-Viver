import { useRef, useState } from 'react';

export default function Enfermidades() {
  const formRef = useRef(null);
  const [salvando, setSalvando] = useState(false);
  const [salvo, setSalvo] = useState(false);

  function salvar() {
    setSalvando(true);
    setSalvo(false);
    setTimeout(() => {
      setSalvando(false);
      setSalvo(true);
    }, 700);
  }

  return (
    <>
    <main className="flex-1 p-gutter-lg flex flex-col gap-gutter-lg max-w-[1150px]">
      <div className="flex flex-wrap items-center justify-between gap-gutter-md">
        <div>
          <h1 className="font-headline text-headline-lg text-light-on-surface">Enfermidades</h1>
          <p className="font-body text-body-md text-light-on-surface-variant">Catálogo de enfermidades e códigos CID para vínculo nos prontuários.</p>
        </div>
        <button type="button" onClick={() => formRef.current?.scrollIntoView({ behavior: 'smooth' })} className="inline-flex items-center gap-gutter-sm px-gutter-lg py-2.5 rounded bg-light-primary text-light-on-primary hover:bg-light-primary-container font-label text-label-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary">
          <span className="material-symbols-outlined text-[20px]" aria-hidden="true">add</span>
          <span>Nova enfermidade</span>
        </button>
      </div>
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-lg items-start">
        {/* Listagem */}
        <section className="lg:col-span-7 flex flex-col gap-gutter-md">
          <div className="bg-light-surface-container-lowest rounded-md border border-light-outline-variant p-gutter-md">
            <label htmlFor="busca-cid" className="font-label text-label-md text-light-on-surface block mb-1">Buscar por descrição ou CID</label>
            <div className="relative flex items-center">
              <span className="material-symbols-outlined text-[20px] text-light-on-surface-variant absolute left-3 pointer-events-none" aria-hidden="true">search</span>
              <input id="busca-cid" type="search" placeholder="Ex.: Neoplasia, Hipertensão ou C50.9" className="w-full pl-10 pr-3 py-2 rounded border border-light-outline font-body text-body-md focus:outline-none focus:border-light-primary focus:ring-2 focus:ring-light-primary/20" />
            </div>
          </div>
          <div className="bg-light-surface-container-lowest rounded-md border border-light-outline-variant overflow-hidden">
            <table className="w-full text-left border-collapse">
              <thead className="bg-light-surface-container-low border-b border-light-outline-variant">
                <tr>
                  <th className="px-3 py-3 font-label text-label-md text-light-on-surface-variant">Descrição</th>
                  <th className="px-3 py-3 font-label text-label-md text-light-on-surface-variant">Tipo</th>
                  <th className="px-3 py-3 font-label text-label-md text-light-on-surface-variant">CID</th>
                  <th className="px-3 py-3 text-right font-label text-label-md text-light-on-surface-variant">Ações</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-light-outline-variant/60">
                <tr className="hover:bg-light-surface-container-low/60">
                  <td className="px-3 py-3 font-body text-body-md font-bold">Neoplasia maligna da mama</td>
                  <td className="px-3 py-3 font-body text-body-md text-light-on-surface-variant">Oncológica</td>
                  <td className="px-3 py-3 font-mono text-mono-md">C50.9</td>
                  <td className="px-3 py-3 text-right">
                    <button type="button" className="font-label text-label-md text-light-primary hover:underline">Editar</button>
                  </td>
                </tr>
                <tr className="hover:bg-light-surface-container-low/60">
                  <td className="px-3 py-3 font-body text-body-md font-bold">Hipertensão essencial (primária)</td>
                  <td className="px-3 py-3 font-body text-body-md text-light-on-surface-variant">Crônica</td>
                  <td className="px-3 py-3 font-mono text-mono-md">I10</td>
                  <td className="px-3 py-3 text-right">
                    <button type="button" className="font-label text-label-md text-light-primary hover:underline">Editar</button>
                  </td>
                </tr>
                <tr className="hover:bg-light-surface-container-low/60">
                  <td className="px-3 py-3 font-body text-body-md font-bold">Diabetes mellitus não-insulino-dependente</td>
                  <td className="px-3 py-3 font-body text-body-md text-light-on-surface-variant">Crônica</td>
                  <td className="px-3 py-3 font-mono text-mono-md">E11</td>
                  <td className="px-3 py-3 text-right">
                    <button type="button" className="font-label text-label-md text-light-primary hover:underline">Editar</button>
                  </td>
                </tr>
                <tr className="hover:bg-light-surface-container-low/60">
                  <td className="px-3 py-3 font-body text-body-md font-bold">Doença pulmonar obstrutiva crônica</td>
                  <td className="px-3 py-3 font-body text-body-md text-light-on-surface-variant">Respiratória</td>
                  <td className="px-3 py-3 font-mono text-mono-md">J44.9</td>
                  <td className="px-3 py-3 text-right">
                    <button type="button" className="font-label text-label-md text-light-primary hover:underline">Editar</button>
                  </td>
                </tr>
              </tbody>
            </table>
            <div className="px-gutter-md py-2.5 bg-light-surface-container-low border-t border-light-outline-variant flex items-center justify-between">
              <span className="font-body text-body-sm text-light-on-surface-variant">Mostrando 1–25 de 64 enfermidades</span>
              <div className="inline-flex gap-1">
                <button type="button" disabled className="px-2.5 py-1 rounded border border-light-outline-variant bg-light-surface-container-high font-label text-label-sm text-light-on-surface-variant cursor-not-allowed">Anterior</button>
                <button type="button" className="px-2.5 py-1 rounded bg-light-primary font-label text-label-sm text-light-on-primary">1</button>
                <button type="button" className="px-2.5 py-1 rounded border border-light-outline-variant bg-light-surface-container-lowest font-label text-label-sm text-light-on-surface">Próxima</button>
              </div>
            </div>
          </div>
        </section>
        {/* Formulário */}
        <section ref={formRef} id="form-enfermidade" className="lg:col-span-5 bg-light-surface-container-lowest rounded-md border border-light-outline-variant p-gutter-lg flex flex-col gap-gutter-md">
          <h2 className="font-headline text-headline-sm text-light-on-surface">Cadastro de Enfermidade</h2>
          <div className="flex flex-col gap-1">
            <label htmlFor="enf-desc" className="font-label text-label-md">Descrição <span className="text-light-error">*</span></label>
            <input id="enf-desc" type="text" placeholder="Ex.: Insuficiência renal crônica" className="px-3 py-2 rounded border border-light-outline font-body text-body-md focus:outline-none focus:border-light-primary focus:ring-2 focus:ring-light-primary/20" />
          </div>
          <div className="flex flex-col gap-1">
            <label htmlFor="enf-cid" className="font-label text-label-md">CID <span className="text-light-error">*</span></label>
            <input id="enf-cid" type="text" placeholder="Ex.: N18.9" className="px-3 py-2 rounded border border-light-outline font-mono text-mono-md focus:outline-none focus:border-light-primary focus:ring-2 focus:ring-light-primary/20" />
          </div>
          <div className="flex flex-col gap-1">
            <label htmlFor="enf-tipo" className="font-label text-label-md">Tipo</label>
            <select id="enf-tipo" className="px-3 py-2 rounded border border-light-outline font-body text-body-md focus:outline-none focus:border-light-primary focus:ring-2 focus:ring-light-primary/20">
              <option>Oncológica</option>
              <option>Crônica</option>
              <option>Respiratória</option>
              <option>Neurológica</option>
              <option>Outra</option>
            </select>
          </div>
          <div className="flex justify-end gap-gutter-sm pt-2">
            <button type="button" className="px-4 py-2 rounded border border-light-outline font-label text-label-lg">Limpar</button>
            <button type="button" onClick={salvar} disabled={salvando} className="px-5 py-2 rounded bg-light-primary text-light-on-primary hover:bg-light-primary-container font-label text-label-lg">{salvando ? 'Salvando...' : 'Salvar enfermidade'}</button>
          </div>
          <div id="enf-ok" role="status" className={`${salvo ? '' : 'hidden '}rounded bg-success-container text-on-success-container px-3 py-2 font-label text-label-md`}>Enfermidade salva com sucesso!</div>
        </section>
      </div>
    </main>
    </>
  );
}
