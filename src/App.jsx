import { Navigate, Route, Routes } from 'react-router-dom';
import AppLayout from './layouts/AppLayout';
import Login from './pages/Login';
import PainelInicial from './pages/PainelInicial';
import Pacientes from './pages/Pacientes';
import CadastroPaciente from './pages/CadastroPaciente';
import Prontuario from './pages/Prontuario';
import Enfermidades from './pages/Enfermidades';
import EstudoSocioeconomico from './pages/EstudoSocioeconomico';
import Beneficios from './pages/Beneficios';
import AutorizacaoImagem from './pages/AutorizacaoImagem';
import Doadores from './pages/Doadores';
import Doacoes from './pages/Doacoes';
import Campanhas from './pages/Campanhas';
import Relatorios from './pages/Relatorios';
import Administracao from './pages/Administracao';
import CadastrosAuxiliares from './pages/CadastrosAuxiliares';

export default function App() {
  return (
    <Routes>
      <Route path="/login" element={<Login />} />
      <Route element={<AppLayout />}>
        <Route path="/" element={<PainelInicial />} />
        <Route path="/pacientes" element={<Pacientes />} />
        <Route path="/pacientes/novo" element={<CadastroPaciente />} />
        <Route path="/pacientes/prontuario" element={<Prontuario />} />
        <Route path="/enfermidades" element={<Enfermidades />} />
        <Route path="/estudos" element={<EstudoSocioeconomico />} />
        <Route path="/beneficios" element={<Beneficios />} />
        <Route path="/autorizacoes" element={<AutorizacaoImagem />} />
        <Route path="/doadores" element={<Doadores />} />
        <Route path="/doacoes" element={<Doacoes />} />
        <Route path="/campanhas" element={<Campanhas />} />
        <Route path="/relatorios" element={<Relatorios />} />
        {/* A tela de Administração tem as duas abas; a rota define qual abre primeiro */}
        <Route path="/usuarios" element={<Administracao key="usuarios" abaInicial="usuarios" />} />
        <Route path="/funcionarios" element={<Administracao key="funcionarios" abaInicial="funcionarios" />} />
        <Route path="/auxiliares" element={<CadastrosAuxiliares />} />
      </Route>
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}
