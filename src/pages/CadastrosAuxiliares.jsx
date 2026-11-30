import { useState } from 'react';

export default function CadastrosAuxiliares() {
  const [aba, setAba] = useState('itens');
  const switchAuxTab = (nome) => setAba(nome);

  return (
    <>
    <main className="flex-1 p-gutter-lg flex flex-col gap-gutter-lg max-w-[1150px]">
      <div>
        <h1 className="font-headline text-headline-lg text-light-on-surface">Cadastros Auxiliares</h1>
        <p className="font-body text-body-md text-light-on-surface-variant">Gerencie listas de apoio do sistema com edição rápida diretamente na tabela.</p>
      </div>
      <div className="bg-light-surface-container-lowest rounded-md border border-light-outline-variant">
        <div role="tablist" className="flex flex-wrap border-b border-light-outline-variant px-gutter-md gap-1">
          <button type="button" onClick={() => switchAuxTab('itens')} id="xtab-itens" className={`px-3 py-3 border-b-2 font-label text-label-md ${aba === 'itens' ? 'border-light-primary text-light-primary' : 'border-transparent text-light-on-surface-variant'}`}>Itens de doação</button>
          <button type="button" onClick={() => switchAuxTab('profissoes')} id="xtab-profissoes" className={`px-3 py-3 border-b-2 font-label text-label-md ${aba === 'profissoes' ? 'border-light-primary text-light-primary' : 'border-transparent text-light-on-surface-variant'}`}>Profissões</button>
          <button type="button" onClick={() => switchAuxTab('parentescos')} id="xtab-parentescos" className={`px-3 py-3 border-b-2 font-label text-label-md ${aba === 'parentescos' ? 'border-light-primary text-light-primary' : 'border-transparent text-light-on-surface-variant'}`}>Parentescos</button>
          <button type="button" onClick={() => switchAuxTab('tipos-beneficio')} id="xtab-tipos-beneficio" className={`px-3 py-3 border-b-2 font-label text-label-md ${aba === 'tipos-beneficio' ? 'border-light-primary text-light-primary' : 'border-transparent text-light-on-surface-variant'}`}>Tipos de benefício</button>
          <button type="button" onClick={() => switchAuxTab('tipos-doacao')} id="xtab-tipos-doacao" className={`px-3 py-3 border-b-2 font-label text-label-md ${aba === 'tipos-doacao' ? 'border-light-primary text-light-primary' : 'border-transparent text-light-on-surface-variant'}`}>Tipos de doação</button>
          <button type="button" onClick={() => switchAuxTab('funcoes')} id="xtab-funcoes" className={`px-3 py-3 border-b-2 font-label text-label-md ${aba === 'funcoes' ? 'border-light-primary text-light-primary' : 'border-transparent text-light-on-surface-variant'}`}>Funções</button>
        </div>
        <div className="p-gutter-lg flex flex-col gap-gutter-md">
          <div className="flex flex-wrap items-end gap-gutter-sm bg-light-surface-container-low p-3 rounded">
            <div className="flex-1 min-w-[220px] flex flex-col gap-1">
              <label className="font-label text-label-md">Descrição <span className="text-light-error">*</span></label>
              <input type="text" placeholder="Ex.: Fralda geriátrica G" className="px-3 py-2 rounded border border-light-outline text-body-md" />
            </div>
            <div id="campo-unidade" className={`${aba === 'itens' ? '' : 'hidden '}w-48 flex flex-col gap-1`}>
              <label className="font-label text-label-md">Unidade de medida <span className="text-light-error">*</span></label>
              <input type="text" placeholder="Ex.: Pacote" className="px-3 py-2 rounded border border-light-outline text-body-md" />
            </div>
            <button type="button" className="px-4 py-2 rounded bg-light-primary text-light-on-primary font-label text-label-lg">+ Adicionar</button>
          </div>
          <table className="w-full text-left border border-light-outline-variant rounded overflow-hidden">
            <thead className="bg-light-surface-container-low border-b border-light-outline-variant">
              <tr>
                <th className="px-3 py-2.5 font-label text-label-md">Descrição (edição inline)</th>
                <th id="col-unidade" className={`${aba === 'itens' ? '' : 'hidden '}px-3 py-2.5 font-label text-label-md`}>Unidade de medida</th>
                <th className="px-3 py-2.5 font-label text-label-md">Situação</th>
                <th className="px-3 py-2.5 text-right font-label text-label-md">Ações</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-light-outline-variant/60">
              <tr>
                <td className="px-3 py-2">
                  <input type="text" defaultValue="Cesta básica" className="w-full px-2 py-1 rounded border border-transparent hover:border-light-outline focus:border-light-primary text-body-md font-bold" />
                </td>
                <td className="px-3 py-2">
                  <input type="text" defaultValue="Unidade" className="w-full px-2 py-1 rounded border border-transparent hover:border-light-outline focus:border-light-primary text-body-md" />
                </td>
                <td className="px-3 py-2">
                  <span className="px-2.5 py-0.5 rounded-full bg-success-container text-on-success-container font-label text-label-sm">Ativo</span>
                </td>
                <td className="px-3 py-2 text-right">
                  <button type="button" className="font-label text-label-md text-light-primary hover:underline">Salvar linha</button>
                </td>
              </tr>
              <tr>
                <td className="px-3 py-2">
                  <input type="text" defaultValue="Fralda geriátrica G" className="w-full px-2 py-1 rounded border border-transparent hover:border-light-outline focus:border-light-primary text-body-md font-bold" />
                </td>
                <td className="px-3 py-2">
                  <input type="text" defaultValue="Pacote" className="w-full px-2 py-1 rounded border border-transparent hover:border-light-outline focus:border-light-primary text-body-md" />
                </td>
                <td className="px-3 py-2">
                  <span className="px-2.5 py-0.5 rounded-full bg-success-container text-on-success-container font-label text-label-sm">Ativo</span>
                </td>
                <td className="px-3 py-2 text-right">
                  <button type="button" className="font-label text-label-md text-light-primary hover:underline">Salvar linha</button>
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </main>
    </>
  );
}
