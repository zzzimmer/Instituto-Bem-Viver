import { useState } from 'react';

export default function Doacoes() {
  const [tipoDoacao, setTipoDoacao] = useState('financeira');
  const toggleDoacaoTipo = (v) => setTipoDoacao(v);

  return (
    <>
    <main className="flex-1 p-gutter-lg flex flex-col gap-gutter-lg max-w-[1150px]">
      <div>
        <h1 className="font-headline text-headline-lg text-light-on-surface">Registro e Gestão de Doações</h1>
        <p className="font-body text-body-md text-light-on-surface-variant">Cadastre doações financeiras ou de materiais vinculadas a campanhas ativas.</p>
      </div>
      {/* Formulário de Doação */}
      <section className="bg-light-surface-container-lowest rounded-md border border-light-outline-variant p-gutter-lg flex flex-col gap-gutter-md">
        <h2 className="font-headline text-headline-sm text-light-on-surface">Registrar nova doação</h2>
        <div className="grid grid-cols-1 md:grid-cols-12 gap-gutter-md">
          <div className="md:col-span-5 flex flex-col gap-1">
            <label className="font-label text-label-md">Doador <span className="text-light-error">*</span></label>
            <select className="px-3 py-2 rounded border border-light-outline font-body text-body-md" defaultValue="D-089 — Roberto Almeida Vasconcelos (PF)">
              <option>D-089 — Roberto Almeida Vasconcelos (PF)</option>
              <option>D-088 — Supermercado Esperança Ltda. (PJ)</option>
            </select>
          </div>
          <div className="md:col-span-3 flex flex-col gap-1">
            <label htmlFor="tipo-doacao" className="font-label text-label-md">Tipo de doação <span className="text-light-error">*</span></label>
            <select id="tipo-doacao" onChange={(e) => toggleDoacaoTipo(e.target.value)} className="px-3 py-2 rounded border border-light-outline font-body text-body-md" value={tipoDoacao}>
              <option value="financeira">Financeira (PIX / Dinheiro / Transf.)</option>
              <option value="material">Material (Alimentos / Fraldas / Itens)</option>
            </select>
          </div>
          <div className="md:col-span-2 flex flex-col gap-1">
            <label className="font-label text-label-md">Data da doação <span className="text-light-error">*</span></label>
            <input type="text" defaultValue="23/11/2026" className="px-3 py-2 rounded border border-light-outline font-mono text-mono-md" />
          </div>
          <div className="md:col-span-2 flex flex-col gap-1">
            <label className="font-label text-label-md">Nº do recibo</label>
            <input type="text" defaultValue="REC-2026-0419" className="px-3 py-2 rounded border border-light-outline font-mono text-mono-md" />
          </div>
          {/* Condicional: Financeira */}
          <div id="doacao-financeira" className={`${tipoDoacao === 'financeira' ? '' : 'hidden '}md:col-span-4 flex flex-col gap-1`}>
            <label className="font-label text-label-md">Valor (R$) <span className="text-light-error">*</span></label>
            <input type="text" defaultValue="R$ 500,00" className="px-3 py-2 rounded border border-light-outline font-mono text-mono-md tabular-nums" />
          </div>
          {/* Condicional: Material */}
          <div id="doacao-material" className={`${tipoDoacao === 'material' ? '' : 'hidden '}md:col-span-4 grid grid-cols-12 gap-2`}>
            <div className="col-span-7 flex flex-col gap-1">
              <label className="font-label text-label-md">Item <span className="text-light-error">*</span></label>
              <select className="px-3 py-2 rounded border border-light-outline text-body-md">
                <option>Cesta básica (Unidade)</option>
                <option>Fralda geriátrica G (Pacote)</option>
                <option>Leite em pó (Lata 400g)</option>
              </select>
            </div>
            <div className="col-span-5 flex flex-col gap-1">
              <label className="font-label text-label-md">Qtd. (Pacotes)</label>
              <input type="number" defaultValue="10" className="px-3 py-2 rounded border border-light-outline font-mono text-mono-md" />
            </div>
          </div>
          <div className="md:col-span-4 flex flex-col gap-1">
            <label className="font-label text-label-md">Campanha (apenas ativas)</label>
            <select className="px-3 py-2 rounded border border-light-outline font-body text-body-md" defaultValue="Natal Solidário 2026">
              <option value="">Sem campanha vinculada</option>
              <option>Natal Solidário 2026</option>
              <option>Campanha de Fraldas Geriátricas</option>
            </select>
          </div>
          <div className="md:col-span-2 flex flex-col gap-1">
            <label className="font-label text-label-md">Data de contato</label>
            <input type="text" defaultValue="22/11/2026" className="px-3 py-2 rounded border border-light-outline font-mono text-mono-md" />
          </div>
          <div className="md:col-span-2 flex flex-col gap-1">
            <label className="font-label text-label-md">Mensageiro</label>
            <input type="text" defaultValue="Carlos Eduardo" className="px-3 py-2 rounded border border-light-outline text-body-md" />
          </div>
        </div>
        <div className="flex items-center justify-between pt-2">
          <span className="font-body text-body-sm text-light-on-surface-variant">Funcionário responsável: <strong>Ana Paula Ribeiro</strong></span>
          <button type="button" className="px-5 py-2.5 rounded bg-light-primary text-light-on-primary hover:bg-light-primary-container font-label text-label-lg">Registrar doação</button>
        </div>
      </section>
      {/* Filtros e Listagem */}
      <section className="bg-light-surface-container-lowest rounded-md border border-light-outline-variant overflow-hidden">
        <div className="p-gutter-md bg-light-surface-container-low border-b border-light-outline-variant flex flex-wrap items-end gap-gutter-md">
          <div className="flex flex-col gap-1">
            <label className="font-label text-label-sm">Período inicial</label>
            <input type="text" defaultValue="01/11/2026" className="w-32 px-2.5 py-1.5 rounded border border-light-outline font-mono text-mono-md" />
          </div>
          <div className="flex flex-col gap-1">
            <label className="font-label text-label-sm">Período final</label>
            <input type="text" defaultValue="30/11/2026" className="w-32 px-2.5 py-1.5 rounded border border-light-outline font-mono text-mono-md" />
          </div>
          <div className="flex flex-col gap-1">
            <label className="font-label text-label-sm">Campanha</label>
            <select className="px-2.5 py-1.5 rounded border border-light-outline text-body-sm">
              <option>Todas</option>
              <option>Natal Solidário 2026</option>
            </select>
          </div>
          <div className="flex flex-col gap-1">
            <label className="font-label text-label-sm">Tipo</label>
            <select className="px-2.5 py-1.5 rounded border border-light-outline text-body-sm">
              <option>Todos</option>
              <option>Financeira</option>
              <option>Material</option>
            </select>
          </div>
          <button type="button" className="px-4 py-1.5 rounded bg-light-primary-tint text-light-on-primary-tint font-label text-label-md">Filtrar</button>
        </div>
        <table className="w-full text-left border-collapse">
          <thead className="bg-light-surface-container-low border-b border-light-outline-variant">
            <tr>
              <th className="px-3 py-2.5 font-label text-label-md text-light-on-surface-variant">Data</th>
              <th className="px-3 py-2.5 font-label text-label-md text-light-on-surface-variant">Doador</th>
              <th className="px-3 py-2.5 font-label text-label-md text-light-on-surface-variant">Tipo</th>
              <th className="px-3 py-2.5 font-label text-label-md text-light-on-surface-variant">Valor / Item</th>
              <th className="px-3 py-2.5 font-label text-label-md text-light-on-surface-variant">Campanha</th>
              <th className="px-3 py-2.5 font-label text-label-md text-light-on-surface-variant">Recibo</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-light-outline-variant/60">
            <tr>
              <td className="px-3 py-3 font-mono text-mono-md tabular-nums">23/11/2026</td>
              <td className="px-3 py-3 font-body text-body-md font-bold">Roberto Almeida Vasconcelos</td>
              <td className="px-3 py-3 font-body text-body-md">Financeira</td>
              <td className="px-3 py-3 font-mono text-mono-md tabular-nums">R$ 500,00</td>
              <td className="px-3 py-3 font-body text-body-md">Natal Solidário 2026</td>
              <td className="px-3 py-3 font-mono text-mono-md">REC-2026-0419</td>
            </tr>
            <tr>
              <td className="px-3 py-3 font-mono text-mono-md tabular-nums">21/11/2026</td>
              <td className="px-3 py-3 font-body text-body-md font-bold">Supermercado Esperança Ltda.</td>
              <td className="px-3 py-3 font-body text-body-md">Material</td>
              <td className="px-3 py-3 font-body text-body-md">20 Unidades — Cesta básica</td>
              <td className="px-3 py-3 font-body text-body-md">Natal Solidário 2026</td>
              <td className="px-3 py-3 font-mono text-mono-md">REC-2026-0415</td>
            </tr>
          </tbody>
        </table>
      </section>
    </main>
    </>
  );
}
