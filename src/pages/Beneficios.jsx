export default function Beneficios() {
  return (
    <>
    <main className="flex-1 p-gutter-lg flex flex-col gap-gutter-lg max-w-[1150px]">
      <div>
        <h1 className="font-headline text-headline-lg text-light-on-surface">Concessão de Benefícios</h1>
        <p className="font-body text-body-md text-light-on-surface-variant">Registre entregas de benefícios e consulte o histórico do paciente.</p>
      </div>
      {/* Formulário de Benefício */}
      <section className="bg-light-surface-container-lowest rounded-md border border-light-outline-variant p-gutter-lg flex flex-col gap-gutter-md">
        <h2 className="font-headline text-headline-sm text-light-on-surface">Registrar novo benefício</h2>
        <div className="grid grid-cols-1 md:grid-cols-12 gap-gutter-md">
          <div className="md:col-span-6 flex flex-col gap-1">
            <label className="font-label text-label-md">Paciente <span className="text-light-error">*</span></label>
            <select className="px-3 py-2 rounded border border-light-outline font-body text-body-md" defaultValue="00142 — Maria Aparecida da Silva">
              <option>00142 — Maria Aparecida da Silva</option>
              <option>00141 — José Carlos Ferreira</option>
            </select>
          </div>
          <div className="md:col-span-3 flex flex-col gap-1">
            <label className="font-label text-label-md">Tipo de benefício <span className="text-light-error">*</span></label>
            <select className="px-3 py-2 rounded border border-light-outline font-body text-body-md" defaultValue="Cesta básica">
              <option>Cesta básica</option>
              <option>Fralda geriátrica</option>
              <option>Suplemento alimentar</option>
              <option>Vale-transporte</option>
            </select>
          </div>
          <div className="md:col-span-2 flex flex-col gap-1">
            <label className="font-label text-label-md">Data <span className="text-light-error">*</span></label>
            <input type="text" defaultValue="23/11/2026" className="px-3 py-2 rounded border border-light-outline font-mono text-mono-md" />
          </div>
          <div className="md:col-span-1 flex flex-col gap-1">
            <label className="font-label text-label-md">Qtd. <span className="text-light-error">*</span></label>
            <input type="number" defaultValue="1" min="1" className="px-3 py-2 rounded border border-light-outline font-mono text-mono-md" />
          </div>
          <div className="md:col-span-12 flex flex-col gap-1">
            <label className="font-label text-label-md">Descrição / observação</label>
            <input type="text" placeholder="Ex.: Cesta básica mensal + 1 lata de suplemento" className="px-3 py-2 rounded border border-light-outline font-body text-body-md" />
          </div>
          <div className="md:col-span-4 flex flex-col gap-1">
            <label className="font-label text-label-md">Membro familiar que recebeu</label>
            <select className="px-3 py-2 rounded border border-light-outline font-body text-body-md" defaultValue="João Batista da Silva (Cônjuge)">
              <option>O próprio paciente</option>
              <option>João Batista da Silva (Cônjuge)</option>
              <option>Lucas Henrique da Silva (Filho)</option>
            </select>
          </div>
          <div className="md:col-span-4 flex flex-col gap-1">
            <label className="font-label text-label-md">Nome de quem recebeu <span className="text-light-error">*</span></label>
            <input type="text" defaultValue="João Batista da Silva" className="px-3 py-2 rounded border border-light-outline font-body text-body-md" />
          </div>
          <div className="md:col-span-4 flex flex-col gap-1">
            <label className="font-label text-label-md">Funcionário responsável</label>
            <input type="text" defaultValue="Ana Paula Ribeiro" readOnly className="px-3 py-2 rounded border border-light-outline-variant bg-light-surface-container-low font-body text-body-md text-light-on-surface-variant" />
          </div>
        </div>
        <div className="flex justify-end">
          <button type="button" className="px-5 py-2.5 rounded bg-light-primary text-light-on-primary hover:bg-light-primary-container font-label text-label-lg">Registrar benefício</button>
        </div>
      </section>
      {/* Histórico do Paciente */}
      <section className="bg-light-surface-container-lowest rounded-md border border-light-outline-variant overflow-hidden">
        <div className="px-gutter-lg py-gutter-md border-b border-light-outline-variant">
          <h2 className="font-headline text-title-md text-light-on-surface">Histórico de benefícios — Maria Aparecida da Silva</h2>
        </div>
        <table className="w-full text-left border-collapse">
          <thead className="bg-light-surface-container-low border-b border-light-outline-variant">
            <tr>
              <th className="px-3 py-2.5 font-label text-label-md text-light-on-surface-variant">Data</th>
              <th className="px-3 py-2.5 font-label text-label-md text-light-on-surface-variant">Tipo</th>
              <th className="px-3 py-2.5 font-label text-label-md text-light-on-surface-variant">Qtd.</th>
              <th className="px-3 py-2.5 font-label text-label-md text-light-on-surface-variant">Descrição</th>
              <th className="px-3 py-2.5 font-label text-label-md text-light-on-surface-variant">Recebido por</th>
              <th className="px-3 py-2.5 font-label text-label-md text-light-on-surface-variant">Familiar</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-light-outline-variant/60">
            <tr>
              <td className="px-3 py-3 font-mono text-mono-md tabular-nums">23/11/2026</td>
              <td className="px-3 py-3 font-body text-body-md font-bold">Cesta básica</td>
              <td className="px-3 py-3 font-mono text-mono-md tabular-nums">1</td>
              <td className="px-3 py-3 font-body text-body-md">Entrega mensal novembro</td>
              <td className="px-3 py-3 font-body text-body-md">João Batista da Silva</td>
              <td className="px-3 py-3 font-body text-body-md text-light-on-surface-variant">Cônjuge</td>
            </tr>
            <tr>
              <td className="px-3 py-3 font-mono text-mono-md tabular-nums">20/10/2026</td>
              <td className="px-3 py-3 font-body text-body-md font-bold">Suplemento alimentar</td>
              <td className="px-3 py-3 font-mono text-mono-md tabular-nums">2</td>
              <td className="px-3 py-3 font-body text-body-md">Latas de 400g conforme prescrição</td>
              <td className="px-3 py-3 font-body text-body-md">Maria Aparecida da Silva</td>
              <td className="px-3 py-3 font-body text-body-md text-light-on-surface-variant">Própria paciente</td>
            </tr>
          </tbody>
        </table>
      </section>
    </main>
    </>
  );
}
