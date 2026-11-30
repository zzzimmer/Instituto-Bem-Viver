import { Link, useNavigate } from 'react-router-dom';

export default function PainelInicial() {
  const navigate = useNavigate();

  return (
    <>
    <main className="flex-1 p-gutter-lg flex flex-col gap-gutter-lg max-w-[1200px]">
      {/* Boas-vindas */}
      <section className="flex flex-wrap items-center justify-between gap-gutter-md">
        <div>
          <h1 className="font-headline text-headline-lg text-light-on-surface">Olá, Ana Paula</h1>
          <p className="font-body text-body-md text-light-on-surface-variant">Resumo das atividades e atalhos rápidos — segunda-feira, 23/11/2026</p>
        </div>
      </section>
      {/* Atalhos Rápidos */}
      <section aria-labelledby="atalhos-title" className="flex flex-col gap-gutter-sm">
        <h2 id="atalhos-title" className="font-headline text-headline-sm text-light-on-surface">Atalhos rápidos</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-gutter-md items-stretch">
          <button type="button" onClick={() => navigate("/pacientes")} className="h-full flex items-center gap-gutter-md p-gutter-md rounded-md bg-light-primary text-light-on-primary hover:bg-light-primary-container text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary focus-visible:ring-offset-2 transition-colors duration-state-change">
            <div className="w-10 h-10 rounded bg-light-on-primary/15 flex items-center justify-center shrink-0">
              <span className="material-symbols-outlined text-[22px]" aria-hidden="true">person_search</span>
            </div>
            <div>
              <span className="font-label text-label-lg block">Buscar paciente</span>
              <span className="font-body text-body-sm">Por nome, CPF ou nº</span>
            </div>
          </button>
          <button type="button" onClick={() => navigate("/pacientes/prontuario")} className="h-full flex items-center gap-gutter-md p-gutter-md rounded-md bg-light-surface-container-lowest border border-light-outline-variant hover:border-light-primary hover:bg-light-primary-tint/40 text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary transition-colors duration-state-change">
            <div className="w-10 h-10 rounded bg-light-primary-tint text-light-primary flex items-center justify-center shrink-0">
              <span className="material-symbols-outlined text-[22px]" aria-hidden="true">clinical_notes</span>
            </div>
            <div>
              <span className="font-label text-label-lg text-light-on-surface block">Novo acompanhamento</span>
              <span className="font-body text-body-sm text-light-on-surface-variant">Registrar atendimento</span>
            </div>
          </button>
          <button type="button" onClick={() => navigate("/beneficios")} className="h-full flex items-center gap-gutter-md p-gutter-md rounded-md bg-light-surface-container-lowest border border-light-outline-variant hover:border-light-primary hover:bg-light-primary-tint/40 text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary transition-colors duration-state-change">
            <div className="w-10 h-10 rounded bg-light-primary-tint text-light-primary flex items-center justify-center shrink-0">
              <span className="material-symbols-outlined text-[22px]" aria-hidden="true">redeem</span>
            </div>
            <div>
              <span className="font-label text-label-lg text-light-on-surface block">Registrar benefício</span>
              <span className="font-body text-body-sm text-light-on-surface-variant">Cesta, fralda ou auxílio</span>
            </div>
          </button>
          <button type="button" onClick={() => navigate("/doacoes")} className="h-full flex items-center gap-gutter-md p-gutter-md rounded-md bg-light-surface-container-lowest border border-light-outline-variant hover:border-light-primary hover:bg-light-primary-tint/40 text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary transition-colors duration-state-change">
            <div className="w-10 h-10 rounded bg-light-tertiary-container text-light-on-tertiary-container flex items-center justify-center shrink-0">
              <span className="material-symbols-outlined text-[22px]" aria-hidden="true">volunteer_activism</span>
            </div>
            <div>
              <span className="font-label text-label-lg text-light-on-surface block">Registrar doação</span>
              <span className="font-body text-body-sm text-light-on-surface-variant">Financeira ou material</span>
            </div>
          </button>
        </div>
      </section>
      {/* Indicadores do Mês */}
      <section aria-labelledby="indicadores-title" className="flex flex-col gap-gutter-sm">
        <h2 id="indicadores-title" className="font-headline text-headline-sm text-light-on-surface">Indicadores do mês (Novembro/2026)</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-gutter-md items-stretch">
          <div className="h-full bg-light-surface-container-lowest rounded-md border border-light-outline-variant p-gutter-lg flex flex-col justify-between gap-gutter-sm">
            <div className="flex items-center justify-between">
              <span className="font-label text-label-md text-light-on-surface-variant">Pacientes ativos</span>
              <span className="material-symbols-outlined text-[20px] text-light-primary" aria-hidden="true">groups</span>
            </div>
            <div>
              <p className="font-headline text-display-md text-light-on-surface tabular-nums">148</p>
              <p className="font-body text-body-sm text-success mt-1">+6 novos cadastros este mês</p>
            </div>
          </div>
          <div className="h-full bg-light-surface-container-lowest rounded-md border border-light-outline-variant p-gutter-lg flex flex-col justify-between gap-gutter-sm">
            <div className="flex items-center justify-between">
              <span className="font-label text-label-md text-light-on-surface-variant">Benefícios do mês</span>
              <span className="material-symbols-outlined text-[20px] text-light-primary" aria-hidden="true">inventory_2</span>
            </div>
            <div>
              <p className="font-headline text-display-md text-light-on-surface tabular-nums">84</p>
              <p className="font-body text-body-sm text-light-on-surface-variant mt-1">Entregas realizadas até 23/11</p>
            </div>
          </div>
          <div className="h-full bg-light-surface-container-lowest rounded-md border border-light-outline-variant p-gutter-lg flex flex-col justify-between gap-gutter-sm">
            <div className="flex items-center justify-between">
              <span className="font-label text-label-md text-light-on-surface-variant">Doações do mês</span>
              <span className="material-symbols-outlined text-[20px] text-light-tertiary" aria-hidden="true">payments</span>
            </div>
            <div>
              <p className="font-headline text-headline-lg text-light-on-surface tabular-nums">R$ 18.450,00</p>
              <p className="font-body text-body-sm text-light-on-surface-variant mt-1">+ 32 doações de materiais</p>
            </div>
          </div>
          <div className="h-full bg-light-surface-container-lowest rounded-md border border-light-outline-variant p-gutter-lg flex flex-col justify-between gap-gutter-sm">
            <div className="flex items-center justify-between">
              <span className="font-label text-label-md text-light-on-surface-variant">Campanhas ativas</span>
              <span className="material-symbols-outlined text-[20px] text-light-primary" aria-hidden="true">campaign</span>
            </div>
            <div>
              <p className="font-headline text-display-md text-light-on-surface tabular-nums">3</p>
              <p className="font-body text-body-sm text-light-on-surface-variant mt-1">Natal Solidário, Fraldas, Alimentos</p>
            </div>
          </div>
        </div>
      </section>
      {/* Últimos Atendimentos e Pendências */}
      <section aria-labelledby="recentes-title" className="bg-light-surface-container-lowest rounded-md border border-light-outline-variant overflow-hidden">
        <div className="px-gutter-lg py-gutter-md border-b border-light-outline-variant flex items-center justify-between">
          <h2 id="recentes-title" className="font-headline text-title-md text-light-on-surface">Últimos registros de atendimento</h2>
          <Link to="/pacientes" className="font-label text-label-md text-light-primary hover:underline">Ver todos os pacientes</Link>
        </div>
        <table className="w-full text-left border-collapse">
          <thead className="bg-light-surface-container-low border-b border-light-outline-variant">
            <tr>
              <th scope="col" className="px-gutter-lg py-2.5 font-label text-label-md text-light-on-surface-variant">Data</th>
              <th scope="col" className="px-gutter-lg py-2.5 font-label text-label-md text-light-on-surface-variant">Paciente</th>
              <th scope="col" className="px-gutter-lg py-2.5 font-label text-label-md text-light-on-surface-variant">Ação registrada</th>
              <th scope="col" className="px-gutter-lg py-2.5 font-label text-label-md text-light-on-surface-variant">Responsável</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-light-outline-variant/60">
            <tr className="hover:bg-light-surface-container-low/60">
              <td className="px-gutter-lg py-3 font-mono text-mono-md tabular-nums text-light-on-surface">23/11/2026</td>
              <td className="px-gutter-lg py-3 font-body text-body-md text-light-on-surface font-bold">Maria Aparecida da Silva</td>
              <td className="px-gutter-lg py-3 font-body text-body-md text-light-on-surface-variant">Entrega de cesta básica + suplemento alimentar</td>
              <td className="px-gutter-lg py-3 font-body text-body-md text-light-on-surface-variant">Ana Paula Ribeiro</td>
            </tr>
            <tr className="hover:bg-light-surface-container-low/60">
              <td className="px-gutter-lg py-3 font-mono text-mono-md tabular-nums text-light-on-surface">23/11/2026</td>
              <td className="px-gutter-lg py-3 font-body text-body-md text-light-on-surface font-bold">José Carlos Ferreira</td>
              <td className="px-gutter-lg py-3 font-body text-body-md text-light-on-surface-variant">Evolução de tratamento — Fisioterapia respiratória</td>
              <td className="px-gutter-lg py-3 font-body text-body-md text-light-on-surface-variant">Dr. Marcos Vinícius</td>
            </tr>
            <tr className="hover:bg-light-surface-container-low/60">
              <td className="px-gutter-lg py-3 font-mono text-mono-md tabular-nums text-light-on-surface">22/11/2026</td>
              <td className="px-gutter-lg py-3 font-body text-body-md text-light-on-surface font-bold">Francisca Oliveira Souza</td>
              <td className="px-gutter-lg py-3 font-body text-body-md text-light-on-surface-variant">Estudo socioeconômico atualizado (ciência assinada)</td>
              <td className="px-gutter-lg py-3 font-body text-body-md text-light-on-surface-variant">Ana Paula Ribeiro</td>
            </tr>
          </tbody>
        </table>
      </section>
    </main>
    </>
  );
}
