export default function Campanhas() {
  return (
    <>
    <main className="flex-1 p-gutter-lg flex flex-col gap-gutter-lg max-w-[1150px]">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="font-headline text-headline-lg text-light-on-surface">Campanhas de Arrecadação</h1>
          <p className="font-body text-body-md text-light-on-surface-variant">Crie campanhas e acompanhe as doações vinculadas a cada ação.</p>
        </div>
        <button type="button" className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded bg-light-primary text-light-on-primary font-label text-label-lg">
          <span className="material-symbols-outlined text-[18px]">add</span>
          <span>Nova campanha</span>
        </button>
      </div>
      {/* Listagem */}
      <section className="bg-light-surface-container-lowest rounded-md border border-light-outline-variant overflow-hidden">
        <table className="w-full text-left border-collapse">
          <thead className="bg-light-surface-container-low border-b border-light-outline-variant">
            <tr>
              <th className="px-3 py-2.5 font-label text-label-md text-light-on-surface-variant">Nome</th>
              <th className="px-3 py-2.5 font-label text-label-md text-light-on-surface-variant">Início</th>
              <th className="px-3 py-2.5 font-label text-label-md text-light-on-surface-variant">Fim</th>
              <th className="px-3 py-2.5 font-label text-label-md text-light-on-surface-variant">Situação</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-light-outline-variant/60">
            <tr className="bg-light-primary-tint/20">
              <td className="px-3 py-3 font-body text-body-md font-bold">Natal Solidário 2026</td>
              <td className="px-3 py-3 font-mono text-mono-md">01/11/2026</td>
              <td className="px-3 py-3 font-mono text-mono-md">24/12/2026</td>
              <td className="px-3 py-3">
                <span className="px-2.5 py-0.5 rounded-full bg-success-container text-on-success-container font-label text-label-sm">Ativa</span>
              </td>
            </tr>
            <tr>
              <td className="px-3 py-3 font-body text-body-md font-bold">Campanha do Agasalho 2026</td>
              <td className="px-3 py-3 font-mono text-mono-md">01/05/2026</td>
              <td className="px-3 py-3 font-mono text-mono-md">31/07/2026</td>
              <td className="px-3 py-3">
                <span className="px-2.5 py-0.5 rounded-full bg-light-surface-container-high text-light-on-surface-variant font-label text-label-sm">Inativa</span>
              </td>
            </tr>
          </tbody>
        </table>
      </section>
      {/* Edição de Campanha + Tabela de Doações Vinculadas */}
      <section className="bg-light-surface-container-lowest rounded-md border border-light-outline-variant p-gutter-lg flex flex-col gap-gutter-lg">
        <h2 className="font-headline text-headline-sm text-light-on-surface">Editar Campanha — Natal Solidário 2026</h2>
        <div className="grid grid-cols-1 md:grid-cols-12 gap-gutter-md items-end">
          <div className="md:col-span-5 flex flex-col gap-1">
            <label className="font-label text-label-md">Nome <span className="text-light-error">*</span></label>
            <input type="text" defaultValue="Natal Solidário 2026" className="px-3 py-2 rounded border border-light-outline text-body-md" />
          </div>
          <div className="md:col-span-2 flex flex-col gap-1">
            <label className="font-label text-label-md">Data de início</label>
            <input type="text" defaultValue="01/11/2026" className="px-3 py-2 rounded border border-light-outline font-mono text-mono-md" />
          </div>
          <div className="md:col-span-2 flex flex-col gap-1">
            <label className="font-label text-label-md">Data de fim</label>
            <input type="text" defaultValue="24/12/2026" className="px-3 py-2 rounded border border-light-outline font-mono text-mono-md" />
          </div>
          <div className="md:col-span-1 flex items-center pb-2">
            <label className="inline-flex items-center gap-1.5">
              <input type="checkbox" defaultChecked className="w-4 h-4 text-light-primary" />
              <span className="font-label text-label-md">Ativa</span>
            </label>
          </div>
          <div className="md:col-span-2 flex justify-end">
            <button type="button" className="w-full px-4 py-2 rounded bg-light-primary text-light-on-primary font-label text-label-lg">Salvar</button>
          </div>
        </div>
        <div className="border-t border-light-outline-variant pt-gutter-md">
          <h3 className="font-headline text-title-md text-light-on-surface mb-2">Doações vinculadas a esta campanha</h3>
          <table className="w-full text-left border border-light-outline-variant rounded overflow-hidden">
            <thead className="bg-light-surface-container-low border-b border-light-outline-variant">
              <tr>
                <th className="px-3 py-2 font-label text-label-md">Data</th>
                <th className="px-3 py-2 font-label text-label-md">Doador</th>
                <th className="px-3 py-2 font-label text-label-md">Tipo</th>
                <th className="px-3 py-2 font-label text-label-md">Valor / Item</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-light-outline-variant/60">
              <tr>
                <td className="px-3 py-2 font-mono text-mono-md">23/11/2026</td>
                <td className="px-3 py-2">Roberto Almeida Vasconcelos</td>
                <td className="px-3 py-2">Financeira</td>
                <td className="px-3 py-2 font-mono text-mono-md">R$ 500,00</td>
              </tr>
              <tr>
                <td className="px-3 py-2 font-mono text-mono-md">21/11/2026</td>
                <td className="px-3 py-2">Supermercado Esperança Ltda.</td>
                <td className="px-3 py-2">Material</td>
                <td className="px-3 py-2">20 Unidades — Cesta básica</td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>
    </main>
    </>
  );
}
