// Itens do menu lateral, na ordem do design. `divider: true` insere a linha separadora antes do item.
export const NAV_ITEMS = [
  { to: '/', label: 'Início', icon: 'home', end: true },
  { to: '/pacientes', label: 'Pacientes', icon: 'personal_injury' },
  { to: '/enfermidades', label: 'Enfermidades', icon: 'medical_information' },
  { to: '/estudos', label: 'Estudos Socioeconômicos', icon: 'assignment' },
  { to: '/beneficios', label: 'Benefícios', icon: 'redeem' },
  { to: '/autorizacoes', label: 'Autorizações de Imagem', icon: 'photo_camera' },
  { to: '/doadores', label: 'Doadores', icon: 'diversity_1', divider: true },
  { to: '/doacoes', label: 'Doações', icon: 'payments' },
  { to: '/campanhas', label: 'Campanhas', icon: 'campaign' },
  { to: '/relatorios', label: 'Relatórios', icon: 'bar_chart' },
  { to: '/auxiliares', label: 'Cadastros Auxiliares', icon: 'tune', divider: true },
  { to: '/funcionarios', label: 'Funcionários', icon: 'badge' },
  { to: '/usuarios', label: 'Usuários e Funções', icon: 'manage_accounts' },
];

// Trilha exibida no cabeçalho de cada rota.
export const BREADCRUMBS = {
  '/': ['Painel Inicial'],
  '/pacientes': ['Pacientes'],
  '/pacientes/novo': [{ label: 'Pacientes', to: '/pacientes' }, 'Cadastro de Paciente'],
  '/pacientes/prontuario': [{ label: 'Pacientes', to: '/pacientes' }, 'Prontuário'],
  '/enfermidades': ['Enfermidades'],
  '/estudos': ['Estudos Socioeconômicos'],
  '/beneficios': ['Benefícios'],
  '/autorizacoes': ['Autorizações de Imagem e Som'],
  '/doadores': ['Doadores'],
  '/doacoes': ['Doações'],
  '/campanhas': ['Campanhas'],
  '/relatorios': ['Relatórios'],
  '/usuarios': ['Administração (Funcionários e Usuários)'],
  '/funcionarios': ['Administração (Funcionários e Usuários)'],
  '/auxiliares': ['Cadastros Auxiliares'],
};
