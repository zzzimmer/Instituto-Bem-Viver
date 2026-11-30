import { useState } from 'react';

export default function Doadores() {
  const [aba, setAba] = useState('dados');
  const [tipoDoador, setTipoDoador] = useState('PF');
  const switchDoadorTab = (nome) => setAba(nome);
  const togglePfPj = (v) => setTipoDoador(v);

  return (
    <>
    <main className="flex-1 p-gutter-lg flex flex-col gap-gutter-lg max-w-[1150px]">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="font-headline text-headline-lg text-light-on-surface">Doadores (PF / PJ)</h1>
          <p className="font-body text-body-md text-light-on-surface-variant">Cadastro de pessoas físicas e jurídicas colaboradoras.</p>
        </div>
      </div>
      {/* Listagem resumida */}
      <section className="bg-light-surface-container-lowest rounded-md border border-light-outline-variant overflow-hidden">
        <table className="w-full text-left border-collapse">
          <thead className="bg-light-surface-container-low border-b border-light-outline-variant">
            <tr>
              <th className="px-3 py-2.5 font-label text-label-md text-light-on-surface-variant">Nº cadastro</th>
              <th className="px-3 py-2.5 font-label text-label-md text-light-on-surface-variant">Nome / Razão Social</th>
              <th className="px-3 py-2.5 font-label text-label-md text-light-on-surface-variant">Tipo</th>
              <th className="px-3 py-2.5 font-label text-label-md text-light-on-surface-variant">Situação</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-light-outline-variant/60">
            <tr>
              <td className="px-3 py-3 font-mono text-mono-md">D-089</td>
              <td className="px-3 py-3 font-body text-body-md font-bold">Roberto Almeida Vasconcelos</td>
              <td className="px-3 py-3 font-label text-label-sm">Pessoa Física (PF)</td>
              <td className="px-3 py-3">
                <span className="px-2.5 py-0.5 rounded-full bg-success-container text-on-success-container font-label text-label-sm">Ativo</span>
              </td>
            </tr>
            <tr>
              <td className="px-3 py-3 font-mono text-mono-md">D-088</td>
              <td className="px-3 py-3 font-body text-body-md font-bold">Supermercado Esperança Ltda.</td>
              <td className="px-3 py-3 font-label text-label-sm">Pessoa Jurídica (PJ)</td>
              <td className="px-3 py-3">
                <span className="px-2.5 py-0.5 rounded-full bg-success-container text-on-success-container font-label text-label-sm">Ativo</span>
              </td>
            </tr>
          </tbody>
        </table>
      </section>
      {/* Cadastro com abas e alternância PF/PJ */}
      <section className="bg-light-surface-container-lowest rounded-md border border-light-outline-variant">
        <div role="tablist" className="flex border-b border-light-outline-variant px-gutter-md gap-gutter-sm">
          <button type="button" onClick={() => switchDoadorTab('dados')} id="dtab-dados" className={`px-gutter-md py-3 border-b-2 font-label text-label-lg ${aba === 'dados' ? 'border-light-primary text-light-primary' : 'border-transparent text-light-on-surface-variant'}`}>Dados do Doador</button>
          <button type="button" onClick={() => switchDoadorTab('telefones')} id="dtab-telefones" className={`px-gutter-md py-3 border-b-2 font-label text-label-lg ${aba === 'telefones' ? 'border-light-primary text-light-primary' : 'border-transparent text-light-on-surface-variant'}`}>Telefones e Endereços</button>
          <button type="button" onClick={() => switchDoadorTab('historico')} id="dtab-historico" className={`px-gutter-md py-3 border-b-2 font-label text-label-lg ${aba === 'historico' ? 'border-light-primary text-light-primary' : 'border-transparent text-light-on-surface-variant'}`}>Histórico de Doações</button>
        </div>
        <div id="dpanel-dados" className={`${aba === 'dados' ? '' : 'hidden '}p-gutter-lg grid grid-cols-1 md:grid-cols-12 gap-gutter-md`}>
          <div className="md:col-span-3 flex flex-col gap-1">
            <label className="font-label text-label-md">Nº cadastro <span className="text-light-error">*</span></label>
            <input type="text" defaultValue="D-089" className="px-3 py-2 rounded border border-light-outline font-mono text-mono-md" />
          </div>
          <div className="md:col-span-3 flex flex-col gap-1">
            <label htmlFor="tipo-doador" className="font-label text-label-md">Tipo <span className="text-light-error">*</span></label>
            <select id="tipo-doador" onChange={(e) => togglePfPj(e.target.value)} className="px-3 py-2 rounded border border-light-outline font-body text-body-md" value={tipoDoador}>
              <option value="PF">Pessoa Física (PF)</option>
              <option value="PJ">Pessoa Jurídica (PJ)</option>
            </select>
          </div>
          <div className="md:col-span-6 flex flex-col gap-1">
            <label className="font-label text-label-md">Nome / Razão Social <span className="text-light-error">*</span></label>
            <input type="text" defaultValue="Roberto Almeida Vasconcelos" className="px-3 py-2 rounded border border-light-outline font-body text-body-md" />
          </div>
          {/* Campos PF */}
          <div id="campos-pf" className={`${tipoDoador === 'PF' ? '' : 'hidden '}md:col-span-12 grid grid-cols-1 md:grid-cols-12 gap-gutter-md`}>
            <div className="md:col-span-3 flex flex-col gap-1">
              <label className="font-label text-label-md">CPF</label>
              <input type="text" defaultValue="412.889.102-33" className="px-3 py-2 rounded border border-light-outline font-mono text-mono-md" />
            </div>
            <div className="md:col-span-3 flex flex-col gap-1">
              <label className="font-label text-label-md">RG</label>
              <input type="text" defaultValue="18.432.900-4" className="px-3 py-2 rounded border border-light-outline font-mono text-mono-md" />
            </div>
            <div className="md:col-span-3 flex flex-col gap-1">
              <label className="font-label text-label-md">Data de nascimento</label>
              <input type="text" defaultValue="08/07/1978" className="px-3 py-2 rounded border border-light-outline font-mono text-mono-md" />
            </div>
            <div className="md:col-span-3 flex flex-col gap-1">
              <label className="font-label text-label-md">Estado civil</label>
              <select className="px-3 py-2 rounded border border-light-outline text-body-md" defaultValue="Casado(a)">
                <option>Casado(a)</option>
                <option>Solteiro(a)</option>
              </select>
            </div>
            <div className="md:col-span-6 flex flex-col gap-1">
              <label className="font-label text-label-md">Profissão</label>
              <input type="text" defaultValue="Comerciante" className="px-3 py-2 rounded border border-light-outline text-body-md" />
            </div>
            <div className="md:col-span-6 flex flex-col gap-1">
              <label className="font-label text-label-md">E-mail</label>
              <input type="email" defaultValue="roberto.vasconcelos@email.com.br" className="px-3 py-2 rounded border border-light-outline text-body-md" />
            </div>
          </div>
          {/* Campos PJ */}
          <div id="campos-pj" className={`${tipoDoador === 'PJ' ? '' : 'hidden '}md:col-span-12 grid grid-cols-1 md:grid-cols-12 gap-gutter-md`}>
            <div className="md:col-span-5 flex flex-col gap-1">
              <label className="font-label text-label-md">CNPJ</label>
              <input type="text" defaultValue="12.345.678/0001-90" className="px-3 py-2 rounded border border-light-outline font-mono text-mono-md" />
            </div>
            <div className="md:col-span-7 flex flex-col gap-1">
              <label className="font-label text-label-md">E-mail institucional</label>
              <input type="email" defaultValue="contato@supermercadoesperanca.com.br" className="px-3 py-2 rounded border border-light-outline text-body-md" />
            </div>
          </div>
          <div className="md:col-span-12 flex justify-end">
            <button type="button" className="px-5 py-2.5 rounded bg-light-primary text-light-on-primary font-label text-label-lg">Salvar doador</button>
          </div>
        </div>
        <div id="dpanel-telefones" className={`${aba === 'telefones' ? '' : 'hidden '}p-gutter-lg font-body text-body-md text-light-on-surface-variant`}>Telefones e endereços do doador com indicação de contato Principal.</div>
        <div id="dpanel-historico" className={`${aba === 'historico' ? '' : 'hidden '}p-gutter-lg`}>
          <table className="w-full text-left border border-light-outline-variant rounded">
            <thead className="bg-light-surface-container-low border-b border-light-outline-variant">
              <tr>
                <th className="px-3 py-2 font-label text-label-md">Data</th>
                <th className="px-3 py-2 font-label text-label-md">Tipo</th>
                <th className="px-3 py-2 font-label text-label-md">Valor / Item</th>
                <th className="px-3 py-2 font-label text-label-md">Recibo</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td className="px-3 py-2 font-mono text-mono-md">10/11/2026</td>
                <td className="px-3 py-2">Financeira</td>
                <td className="px-3 py-2 font-mono text-mono-md">R$ 500,00</td>
                <td className="px-3 py-2 font-mono text-mono-md">REC-2026-0412</td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>
    </main>
    </>
  );
}
