export default function Relatorios() {
  return (
    <>
    <main className="flex-1 p-gutter-lg flex flex-col gap-gutter-lg max-w-[1150px]">
      <div className="flex flex-wrap items-center justify-between gap-gutter-md">
        <div>
          <h1 className="font-headline text-headline-lg text-light-on-surface">Relatório de Pacientes por Enfermidade e Região</h1>
          <p className="font-body text-body-md text-light-on-surface-variant">Filtre por diagnóstico e localização para planejar ações regionais.</p>
        </div>
        <div className="flex items-center gap-gutter-sm">
          <button type="button" className="inline-flex items-center gap-1.5 px-4 py-2 rounded border border-light-outline bg-light-surface-container-lowest text-light-on-surface font-label text-label-lg">
            <span className="material-symbols-outlined text-[18px]">print</span>
            <span>Imprimir</span>
          </button>
          <button type="button" className="inline-flex items-center gap-1.5 px-4 py-2 rounded bg-light-primary text-light-on-primary font-label text-label-lg">
            <span className="material-symbols-outlined text-[18px]">picture_as_pdf</span>
            <span>Exportar PDF</span>
          </button>
        </div>
      </div>
      {/* Filtros */}
      <section className="bg-light-surface-container-lowest rounded-md border border-light-outline-variant p-gutter-md grid grid-cols-1 md:grid-cols-12 gap-gutter-md items-end">
        <div className="md:col-span-4 flex flex-col gap-1">
          <label className="font-label text-label-md">Enfermidade</label>
          <select className="px-3 py-2 rounded border border-light-outline text-body-md" defaultValue="Todas as enfermidades">
            <option>Todas as enfermidades</option>
            <option>Neoplasia maligna da mama (C50.9)</option>
            <option>Hipertensão essencial (I10)</option>
          </select>
        </div>
        <div className="md:col-span-2 flex flex-col gap-1">
          <label className="font-label text-label-md">Estado</label>
          <select className="px-3 py-2 rounded border border-light-outline text-body-md" defaultValue="SP">
            <option>SP</option>
            <option>Todos</option>
          </select>
        </div>
        <div className="md:col-span-3 flex flex-col gap-1">
          <label className="font-label text-label-md">Município</label>
          <select className="px-3 py-2 rounded border border-light-outline text-body-md" defaultValue="Ribeirão Preto">
            <option>Ribeirão Preto</option>
            <option>Sertãozinho</option>
          </select>
        </div>
        <div className="md:col-span-3 flex flex-col gap-1">
          <label className="font-label text-label-md">Bairro</label>
          <select className="px-3 py-2 rounded border border-light-outline text-body-md" defaultValue="Todos os bairros">
            <option>Todos os bairros</option>
            <option>Vila Tibério</option>
            <option>Campos Elíseos</option>
          </select>
        </div>
      </section>
      {/* Tabela + Total */}
      <section className="bg-light-surface-container-lowest rounded-md border border-light-outline-variant overflow-hidden">
        <div className="px-gutter-lg py-3 bg-light-primary-tint/50 border-b border-light-outline-variant flex items-center justify-between">
          <span className="font-label text-label-lg text-light-on-primary-tint">Total de pacientes encontrados: <strong className="font-mono">38</strong></span>
        </div>
        <table className="w-full text-left border-collapse">
          <thead className="bg-light-surface-container-low border-b border-light-outline-variant">
            <tr>
              <th className="px-3 py-2.5 font-label text-label-md text-light-on-surface-variant">Nº cadastro</th>
              <th className="px-3 py-2.5 font-label text-label-md text-light-on-surface-variant">Nome</th>
              <th className="px-3 py-2.5 font-label text-label-md text-light-on-surface-variant">Enfermidade</th>
              <th className="px-3 py-2.5 font-label text-label-md text-light-on-surface-variant">CID</th>
              <th className="px-3 py-2.5 font-label text-label-md text-light-on-surface-variant">Localização</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-light-outline-variant/60">
            <tr>
              <td className="px-3 py-3 font-mono text-mono-md">00142</td>
              <td className="px-3 py-3 font-body text-body-md font-bold">Maria Aparecida da Silva</td>
              <td className="px-3 py-3 font-body text-body-md">Neoplasia maligna da mama</td>
              <td className="px-3 py-3 font-mono text-mono-md">C50.9</td>
              <td className="px-3 py-3 font-body text-body-md">Vila Tibério — Ribeirão Preto/SP</td>
            </tr>
            <tr>
              <td className="px-3 py-3 font-mono text-mono-md">00141</td>
              <td className="px-3 py-3 font-body text-body-md font-bold">José Carlos Ferreira</td>
              <td className="px-3 py-3 font-body text-body-md">Doença pulmonar obstrutiva crônica</td>
              <td className="px-3 py-3 font-mono text-mono-md">J44.9</td>
              <td className="px-3 py-3 font-body text-body-md text-light-on-surface-variant italic">Não informada</td>
            </tr>
          </tbody>
        </table>
      </section>
    </main>
    </>
  );
}
