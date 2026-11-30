import { useState } from 'react';

export default function Administracao({ abaInicial = 'usuarios' }) {
  const [aba, setAba] = useState(abaInicial);
  const switchAdminTab = (nome) => setAba(nome);

  return (
    <>
    <main className="flex-1 p-gutter-lg flex flex-col gap-gutter-lg max-w-[1150px]">
      <div>
        <h1 className="font-headline text-headline-lg text-light-on-surface">Administração — Funcionários e Usuários</h1>
        <p className="font-body text-body-md text-light-on-surface-variant">Gerencie colaboradores, acessos ao sistema e perfis de permissão.</p>
      </div>
      {/* Abas Funcionários / Usuários */}
      <div className="bg-light-surface-container-lowest rounded-md border border-light-outline-variant">
        <div role="tablist" className="flex border-b border-light-outline-variant px-gutter-md gap-gutter-sm">
          <button type="button" onClick={() => switchAdminTab('usuarios')} id="atab-usuarios" className={`px-gutter-md py-3.5 border-b-2 font-label text-label-lg ${aba === 'usuarios' ? 'border-light-primary text-light-primary' : 'border-transparent text-light-on-surface-variant'}`}>Usuários do Sistema</button>
          <button type="button" onClick={() => switchAdminTab('funcionarios')} id="atab-funcionarios" className={`px-gutter-md py-3.5 border-b-2 font-label text-label-lg ${aba === 'funcionarios' ? 'border-light-primary text-light-primary' : 'border-transparent text-light-on-surface-variant'}`}>Funcionários</button>
        </div>
        {/* Painel Usuários */}
        <div id="apanel-usuarios" className={`${aba === 'usuarios' ? '' : 'hidden '}p-gutter-lg flex flex-col gap-gutter-lg`}>
          <table className="w-full text-left border border-light-outline-variant rounded overflow-hidden">
            <thead className="bg-light-surface-container-low border-b border-light-outline-variant">
              <tr>
                <th className="px-3 py-2.5 font-label text-label-md">Login</th>
                <th className="px-3 py-2.5 font-label text-label-md">Funcionário</th>
                <th className="px-3 py-2.5 font-label text-label-md">Funções</th>
                <th className="px-3 py-2.5 font-label text-label-md">Situação</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-light-outline-variant/60">
              <tr>
                <td className="px-3 py-3 font-mono text-mono-md">ana.ribeiro</td>
                <td className="px-3 py-3 font-body text-body-md font-bold">Ana Paula Ribeiro</td>
                <td className="px-3 py-3">
                  <div className="flex flex-wrap gap-1">
                    <span className="px-2 py-0.5 rounded-full bg-light-primary-tint text-light-on-primary-tint font-label text-label-sm">Assistente Social</span>
                    <span className="px-2 py-0.5 rounded-full bg-light-secondary-container text-light-on-secondary-container font-label text-label-sm">Atendimento</span>
                  </div>
                </td>
                <td className="px-3 py-3">
                  <span className="px-2.5 py-0.5 rounded-full bg-success-container text-on-success-container font-label text-label-sm">Ativo</span>
                </td>
              </tr>
            </tbody>
          </table>
          {/* Formulário de Usuário */}
          <div className="border-t border-light-outline-variant pt-gutter-md grid grid-cols-1 md:grid-cols-12 gap-gutter-md">
            <h2 className="md:col-span-12 font-headline text-headline-sm">Cadastrar / Editar Usuário</h2>
            <div className="md:col-span-6 flex flex-col gap-1">
              <label className="font-label text-label-md">Funcionário (ativos sem usuário) <span className="text-light-error">*</span></label>
              <select className="px-3 py-2 rounded border border-light-outline text-body-md" defaultValue="Juliana Mendes Costa — Recepcionista">
                <option>Juliana Mendes Costa — Recepcionista</option>
              </select>
            </div>
            <div className="md:col-span-6 flex flex-col gap-1">
              <label className="font-label text-label-md">Login <span className="text-light-error">*</span></label>
              <input type="text" defaultValue="juliana.costa" className="px-3 py-2 rounded border border-light-outline font-mono text-mono-md" />
              <span className="font-body text-body-sm text-success">Login disponível para uso</span>
            </div>
            <div className="md:col-span-6 flex flex-col gap-1">
              <label className="font-label text-label-md">Senha <span className="text-light-error">*</span></label>
              <input type="password" defaultValue="SenhaForte@2026" className="px-3 py-2 rounded border border-light-outline text-body-md" />
              <div className="flex items-center gap-2 mt-1">
                <div className="flex-1 h-1.5 rounded-full bg-light-surface-container-high overflow-hidden">
                  <div className="w-4/5 h-full bg-success"></div>
                </div>
                <span className="font-label text-label-sm text-success">Forte</span>
              </div>
            </div>
            <div className="md:col-span-6 flex flex-col gap-1">
              <label className="font-label text-label-md">Confirmar senha <span className="text-light-error">*</span></label>
              <input type="password" defaultValue="SenhaForte@2026" className="px-3 py-2 rounded border border-light-outline text-body-md" />
            </div>
            <div className="md:col-span-12 flex flex-col gap-2">
              <span className="font-label text-label-md">Funções</span>
              <div className="flex flex-wrap gap-gutter-md">
                <label className="inline-flex items-center gap-2">
                  <input type="checkbox" defaultChecked className="w-4 h-4 text-light-primary" />
                  <span>Atendimento</span>
                </label>
                <label className="inline-flex items-center gap-2">
                  <input type="checkbox" className="w-4 h-4 text-light-primary" />
                  <span>Assistente Social</span>
                </label>
                <label className="inline-flex items-center gap-2">
                  <input type="checkbox" className="w-4 h-4 text-light-primary" />
                  <span>Captação / Doações</span>
                </label>
                <label className="inline-flex items-center gap-2">
                  <input type="checkbox" className="w-4 h-4 text-light-primary" />
                  <span>Administrador</span>
                </label>
              </div>
            </div>
            <div className="md:col-span-12 flex items-center justify-between pt-2">
              <label className="inline-flex items-center gap-2">
                <input type="checkbox" defaultChecked className="w-4 h-4 text-light-primary" />
                <span className="font-label text-label-md">Usuário Ativo</span>
              </label>
              <div className="flex gap-2">
                <button type="button" className="px-4 py-2 rounded border border-light-outline font-label text-label-md">Redefinir senha</button>
                <button type="button" className="px-5 py-2 rounded bg-light-primary text-light-on-primary font-label text-label-lg">Salvar usuário</button>
              </div>
            </div>
          </div>
        </div>
        {/* Painel Funcionários */}
        <div id="apanel-funcionarios" className={`${aba === 'funcionarios' ? '' : 'hidden '}p-gutter-lg flex flex-col gap-gutter-md`}>
          <div className="grid grid-cols-1 md:grid-cols-12 gap-gutter-md items-end bg-light-surface-container-low p-gutter-md rounded">
            <div className="md:col-span-4 flex flex-col gap-1">
              <label className="font-label text-label-md">Nome <span className="text-light-error">*</span></label>
              <input type="text" placeholder="Nome completo" className="px-3 py-2 rounded border border-light-outline text-body-md" />
            </div>
            <div className="md:col-span-3 flex flex-col gap-1">
              <label className="font-label text-label-md">CPF</label>
              <input type="text" placeholder="000.000.000-00" className="px-3 py-2 rounded border border-light-outline font-mono text-mono-md" />
            </div>
            <div className="md:col-span-3 flex flex-col gap-1">
              <label className="font-label text-label-md">Cargo</label>
              <input type="text" placeholder="Ex.: Assistente Social" className="px-3 py-2 rounded border border-light-outline text-body-md" />
            </div>
            <div className="md:col-span-2">
              <button type="button" className="w-full px-4 py-2 rounded bg-light-primary text-light-on-primary font-label text-label-lg">Salvar</button>
            </div>
          </div>
          <table className="w-full text-left border border-light-outline-variant rounded overflow-hidden">
            <thead className="bg-light-surface-container-low border-b border-light-outline-variant">
              <tr>
                <th className="px-3 py-2 font-label text-label-md">Nome</th>
                <th className="px-3 py-2 font-label text-label-md">CPF</th>
                <th className="px-3 py-2 font-label text-label-md">Cargo</th>
                <th className="px-3 py-2 font-label text-label-md">Situação</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-light-outline-variant/60">
              <tr>
                <td className="px-3 py-2.5 font-bold">Ana Paula Ribeiro</td>
                <td className="px-3 py-2.5 font-mono text-mono-md">221.334.556-77</td>
                <td className="px-3 py-2.5">Assistente Social</td>
                <td className="px-3 py-2.5">
                  <span className="px-2.5 py-0.5 rounded-full bg-success-container text-on-success-container font-label text-label-sm">Ativo</span>
                </td>
              </tr>
              <tr>
                <td className="px-3 py-2.5 font-bold">Juliana Mendes Costa</td>
                <td className="px-3 py-2.5 font-mono text-mono-md">334.998.112-09</td>
                <td className="px-3 py-2.5">Recepcionista</td>
                <td className="px-3 py-2.5">
                  <span className="px-2.5 py-0.5 rounded-full bg-success-container text-on-success-container font-label text-label-sm">Ativo</span>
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
