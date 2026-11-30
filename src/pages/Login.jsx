import { useState } from 'react';
import { useNavigate } from 'react-router-dom';

export default function Login() {
  const navigate = useNavigate();
  // 'normal' | 'error' | 'lockout' — o seletor no rodapé do cartão alterna entre os estados do design
  const [loginState, setLoginState] = useState('normal');
  const [showPassword, setShowPassword] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const locked = loginState === 'lockout';

  function handleSubmit(e) {
    e.preventDefault();
    setSubmitting(true);
    setTimeout(() => navigate('/'), 900);
  }

  return (
    <>
    <div className="min-h-screen flex flex-col justify-between bg-light-surface">
      <main className="flex-1 flex items-center justify-center p-gutter-lg">
        <div className="w-full max-w-[440px] flex flex-col gap-gutter-lg">
          {/* Cabeçalho institucional */}
          <div className="flex flex-col items-center text-center gap-gutter-sm">
            <div className="w-14 h-14 rounded-lg bg-light-primary text-light-on-primary flex items-center justify-center">
              <span className="material-symbols-outlined text-[32px]" aria-hidden="true">volunteer_activism</span>
            </div>
            <div>
              <h1 className="font-headline text-headline-lg text-light-on-surface">Instituto Bem Viver</h1>
              <p className="font-body text-body-md text-light-on-surface-variant">Sistema de Gestão de Pacientes, Benefícios e Doações</p>
            </div>
          </div>
          {/* Cartão de Login */}
          <section aria-labelledby="login-title" className="bg-light-surface-container-lowest rounded-md border border-light-outline-variant p-gutter-xl flex flex-col gap-gutter-lg">
            <div>
              <h2 id="login-title" className="font-headline text-headline-md text-light-on-surface">Acesse sua conta</h2>
              <p className="font-body text-body-sm text-light-on-surface-variant mt-1">Informe seu login e senha para iniciar o atendimento.</p>
            </div>
            {/* Alerta de erro genérico (oculto por padrão, alternável via script) */}
            {loginState === 'error' && (
            <div id="alert-error" role="alert" className="rounded border border-light-error bg-light-error-container text-light-on-error-container p-3 flex items-start gap-gutter-sm">
              <span className="material-symbols-outlined text-[20px] shrink-0 mt-0.5" aria-hidden="true">error</span>
              <div className="font-body text-body-sm">
                <strong className="font-bold block">Login ou senha incorretos</strong>
                <span>Verifique os dados informados e tente novamente.</span>
              </div>
            </div>
            )}
            {/* Alerta de bloqueio temporário após 5 tentativas */}
            {locked && (
            <div id="alert-lockout" role="alert" className="rounded border border-warning bg-warning-container text-on-warning-container p-3 flex items-start gap-gutter-sm">
              <span className="material-symbols-outlined text-[20px] shrink-0 mt-0.5" aria-hidden="true">lock_clock</span>
              <div className="font-body text-body-sm">
                <strong className="font-bold block">Acesso bloqueado temporariamente</strong>
                <span>Você atingiu o limite de 5 tentativas incorretas. Aguarde 15 minutos ou contate a administração.</span>
              </div>
            </div>
            )}
            <form id="login-form" onSubmit={handleSubmit} className="flex flex-col gap-gutter-md" noValidate>
              {/* Campo Login */}
              <div className="flex flex-col gap-gutter-xs">
                <label htmlFor="login-user" data-design-text-token="label-md" className="font-label text-label-md text-light-on-surface">Login <span className="text-light-error" aria-hidden="true">*</span></label>
                <input id="login-user" name="login" type="text" autoComplete="username" defaultValue="ana.ribeiro" placeholder="Digite seu usuário" required className="w-full px-3 py-2.5 rounded border border-light-outline bg-light-surface-container-lowest font-body text-body-md text-light-on-surface placeholder:text-light-outline focus:outline-none focus:border-light-primary focus:ring-2 focus:ring-light-primary/25 transition-colors duration-state-change" />
                <span id="login-user-error" role="alert" className="hidden font-body text-body-sm text-light-error">Informe o seu login.</span>
              </div>
              {/* Campo Senha com mostrar/ocultar */}
              <div className="flex flex-col gap-gutter-xs">
                <label htmlFor="login-pass" data-design-text-token="label-md" className="font-label text-label-md text-light-on-surface">Senha <span className="text-light-error" aria-hidden="true">*</span></label>
                <div className="relative flex items-center">
                  <input id="login-pass" name="password" type={showPassword ? 'text' : 'password'} autoComplete="current-password" defaultValue="senha1234" placeholder="Digite sua senha" required className="w-full pl-3 pr-11 py-2.5 rounded border border-light-outline bg-light-surface-container-lowest font-body text-body-md text-light-on-surface placeholder:text-light-outline focus:outline-none focus:border-light-primary focus:ring-2 focus:ring-light-primary/25 transition-colors duration-state-change" />
                  <button id="toggle-password" type="button" onClick={() => setShowPassword((v) => !v)} aria-label={showPassword ? 'Ocultar senha' : 'Mostrar senha'} aria-pressed={showPassword} className="absolute right-2 p-1.5 rounded text-light-on-surface-variant hover:text-light-primary hover:bg-light-primary-tint focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary">
                    <span id="toggle-password-icon" className="material-symbols-outlined text-[20px]" aria-hidden="true">{showPassword ? 'visibility_off' : 'visibility'}</span>
                  </button>
                </div>
                <span id="login-pass-error" role="alert" className="hidden font-body text-body-sm text-light-error">Informe a sua senha.</span>
              </div>
              {/* Lembrar usuário e Esqueci minha senha */}
              <div className="flex items-center justify-between gap-gutter-sm pt-1">
                <label className="inline-flex items-center gap-gutter-sm cursor-pointer select-none">
                  <input id="remember-user" type="checkbox" defaultChecked className="w-4 h-4 rounded-sm border-light-outline text-light-primary focus:ring-2 focus:ring-light-primary/30" />
                  <span data-design-text-token="body-md" className="font-body text-body-md text-light-on-surface">Lembrar meu usuário</span>
                </label>
                <a href="#recuperar-senha" className="font-label text-label-md text-light-primary hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary rounded px-1">Esqueci minha senha</a>
              </div>
              {/* Botão Entrar */}
              <button id="btn-submit" data-component-id="button-primary" data-component-type="button" data-component-variant="primary" type="submit" disabled={locked || submitting} className={`${locked ? 'opacity-50 cursor-not-allowed ' : ''}w-full mt-2 inline-flex items-center justify-center gap-gutter-sm px-gutter-lg py-3 rounded bg-light-primary text-light-on-primary hover:bg-light-primary-container focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary focus-visible:ring-offset-2 transition-colors duration-state-change`}>
                <span id="btn-submit-text" data-design-text-token="label-lg" className="font-label text-label-lg">{submitting ? 'Entrando...' : 'Entrar'}</span>
              </button>
            </form>
            {/* Seletor discreto para visualizar os estados de erro exigidos */}
            <div className="pt-gutter-md border-t border-light-outline-variant flex items-center justify-between gap-gutter-sm">
              <span className="font-body text-body-sm text-light-on-surface-variant">Visualizar estado:</span>
              <div className="flex items-center gap-gutter-xs">
                <button type="button" onClick={() => setLoginState('normal')} className="px-2 py-1 rounded text-label-sm font-label bg-light-surface-container-low text-light-on-surface hover:bg-light-surface-container-high focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary">Normal</button>
                <button type="button" onClick={() => setLoginState('error')} className="px-2 py-1 rounded text-label-sm font-label bg-light-error-container text-light-on-error-container hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-error">Erro</button>
                <button type="button" onClick={() => setLoginState('lockout')} className="px-2 py-1 rounded text-label-sm font-label bg-warning-container text-on-warning-container hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-warning">Bloqueio (5x)</button>
              </div>
            </div>
          </section>
        </div>
      </main>
      <footer className="py-gutter-md text-center">
        <p className="font-body text-body-sm text-light-on-surface-variant">Instituto Bem Viver • Sistema de Gestão Social e Assistencial</p>
      </footer>
    </div>
    </>
  );
}
