import { useState } from 'react';

export default function AutorizacaoImagem() {
  const [erroUpload, setErroUpload] = useState(false);

  return (
    <>
    <main className="flex-1 p-gutter-lg flex flex-col gap-gutter-lg max-w-[1100px]">
      <div>
        <h1 className="font-headline text-headline-lg text-light-on-surface">Autorização de Imagem e Som</h1>
        <p className="font-body text-body-md text-light-on-surface-variant">Gerencie os termos assinados pelos responsáveis legais e anexe o documento digitalizado.</p>
      </div>
      {/* Formulário */}
      <section className="bg-light-surface-container-lowest rounded-md border border-light-outline-variant p-gutter-lg flex flex-col gap-gutter-md">
        <h2 className="font-headline text-headline-sm text-light-on-surface">Nova autorização — Maria Aparecida da Silva (Nº 00142)</h2>
        <div className="grid grid-cols-1 md:grid-cols-12 gap-gutter-md">
          <div className="md:col-span-5 flex flex-col gap-1">
            <label className="font-label text-label-md">Responsável legal <span className="text-light-error">*</span></label>
            <select className="px-3 py-2 rounded border border-light-outline font-body text-body-md" defaultValue="João Batista da Silva (Cônjuge — Responsável legal)">
              <option>João Batista da Silva (Cônjuge — Responsável legal)</option>
            </select>
            <span className="font-body text-body-sm text-light-on-surface-variant">Lista apenas familiares marcados como responsáveis legais.</span>
          </div>
          <div className="md:col-span-3 flex flex-col gap-1">
            <label className="font-label text-label-md">Data da assinatura <span className="text-light-error">*</span></label>
            <input type="text" defaultValue="23/11/2026" className="px-3 py-2 rounded border border-light-outline font-mono text-mono-md" />
          </div>
          <div className="md:col-span-2 flex flex-col gap-1">
            <label className="font-label text-label-md">Autorizado</label>
            <select className="px-3 py-2 rounded border border-light-outline font-body text-body-md" defaultValue="Sim">
              <option>Sim</option>
              <option>Não</option>
            </select>
          </div>
          <div className="md:col-span-2 flex items-end pb-2">
            <label className="inline-flex items-center gap-2 cursor-pointer">
              <input type="checkbox" defaultChecked className="w-4 h-4 rounded-sm text-light-primary" />
              <span className="font-label text-label-md">Redes sociais</span>
            </label>
          </div>
          {/* Upload com pré-visualização e validação */}
          <div className="md:col-span-12 flex flex-col gap-2">
            <label className="font-label text-label-md">Termo digitalizado (PDF, JPG ou PNG até 10 MB) <span className="text-light-error">*</span></label>
            <div className="border-2 border-dashed border-light-outline-variant rounded-md p-gutter-md bg-light-surface-container-low flex flex-wrap items-center justify-between gap-gutter-md">
              <div className="flex items-center gap-gutter-sm">
                <span className="material-symbols-outlined text-[28px] text-light-primary" aria-hidden="true">upload_file</span>
                <div>
                  <p className="font-label text-label-md text-light-on-surface">termo_autorizacao_00142.pdf (1,8 MB)</p>
                  <p className="font-body text-body-sm text-on-success-container">Arquivo válido • Pré-visualização pronta</p>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <button type="button" onClick={() => setErroUpload((v) => !v)} className="px-3 py-1.5 rounded border border-light-outline bg-light-surface-container-lowest font-label text-label-md">Simular erro de formato/tamanho</button>
                <label className="px-4 py-1.5 rounded bg-light-primary-tint text-light-on-primary-tint font-label text-label-md cursor-pointer">Selecionar arquivo <input type="file" accept=".pdf,.jpg,.jpeg,.png" className="hidden" /></label>
              </div>
            </div>
            <span id="upload-erro" role="alert" className={`${erroUpload ? '' : 'hidden '}inline-flex items-center gap-1 font-body text-body-sm text-light-error`}>
              <span className="material-symbols-outlined text-[16px]" aria-hidden="true">error</span>
              <span>Formato inválido ou arquivo acima de 10 MB. Envie apenas PDF, JPG ou PNG até 10 MB.</span>
            </span>
          </div>
        </div>
        <div className="flex justify-end">
          <button type="button" className="px-5 py-2.5 rounded bg-light-primary text-light-on-primary hover:bg-light-primary-container font-label text-label-lg">Salvar autorização</button>
        </div>
      </section>
      {/* Lista de Autorizações */}
      <section className="bg-light-surface-container-lowest rounded-md border border-light-outline-variant overflow-hidden">
        <div className="px-gutter-lg py-gutter-md border-b border-light-outline-variant">
          <h2 className="font-headline text-title-md text-light-on-surface">Autorizações registradas</h2>
        </div>
        <table className="w-full text-left border-collapse">
          <thead className="bg-light-surface-container-low border-b border-light-outline-variant">
            <tr>
              <th className="px-3 py-2.5 font-label text-label-md text-light-on-surface-variant">Data</th>
              <th className="px-3 py-2.5 font-label text-label-md text-light-on-surface-variant">Responsável legal</th>
              <th className="px-3 py-2.5 font-label text-label-md text-light-on-surface-variant">Autorizado</th>
              <th className="px-3 py-2.5 font-label text-label-md text-light-on-surface-variant">Redes sociais</th>
              <th className="px-3 py-2.5 font-label text-label-md text-light-on-surface-variant">Termo</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-light-outline-variant/60">
            <tr>
              <td className="px-3 py-3 font-mono text-mono-md">23/11/2026</td>
              <td className="px-3 py-3 font-body text-body-md font-bold">João Batista da Silva</td>
              <td className="px-3 py-3">
                <span className="px-2.5 py-0.5 rounded-full bg-success-container text-on-success-container font-label text-label-sm">Sim</span>
              </td>
              <td className="px-3 py-3 font-body text-body-md">Sim</td>
              <td className="px-3 py-3">
                <button type="button" className="font-label text-label-md text-light-primary hover:underline">Visualizar PDF</button>
              </td>
            </tr>
          </tbody>
        </table>
      </section>
    </main>
    </>
  );
}
