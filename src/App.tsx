import { useMemo, useState, type ReactNode } from "react";
import { Activity, ArrowUpRight, Bot, BriefcaseBusiness, CheckCircle2, CircleDot, Globe2, LayoutDashboard, Search, Settings2, ShieldCheck, Sparkles, Users } from "lucide-react";

type Lead = { company: string; niche: string; market: string; status: string; score: number };
const initialLeads: Lead[] = [
  { company: "Northstar Dental", niche: "Clínica odontológica", market: "Estados Unidos", status: "Pesquisa pendente", score: 92 },
  { company: "Ateliê Aurora", niche: "Arquitetura", market: "Brasil", status: "Novo lead", score: 86 },
  { company: "Velvet Auto Care", niche: "Estética automotiva", market: "Reino Unido", status: "Briefing", score: 81 },
];

const agents = [
  ["Prospector", "Encontra empresas e oportunidades", "Aguardando fonte"],
  ["Researcher", "Valida dados, presença digital e aderência", "Aguardando leads"],
  ["Designer", "Cria direção visual e protótipos", "Disponível"],
  ["Frontend", "Implementa interfaces responsivas", "Disponível"],
  ["Backend", "Constrói APIs e integrações", "Disponível"],
  ["QA", "Testa qualidade, acessibilidade e performance", "Disponível"],
  ["Sales", "Prepara propostas para aprovação humana", "Supervisão"],
  ["Manager", "Coordena filas, prazos e entregas", "Disponível"],
];

export default function App() {
  const [section, setSection] = useState("Visão geral");
  const [query, setQuery] = useState("");
  const [leads] = useState(initialLeads);
  const filtered = useMemo(() => leads.filter(x => (x.company + x.niche + x.market).toLowerCase().includes(query.toLowerCase())), [leads, query]);

  return <div className="shell">
    <aside className="sidebar">
      <div className="brand"><div className="brand-mark"><Sparkles size={20}/></div><div><b>WEB AGENCY</b><small>AI OPERATIONS</small></div></div>
      <div className="workspace-label">WORKSPACE</div>
      {[[LayoutDashboard,"Visão geral"],[BriefcaseBusiness,"Projetos"],[Users,"Clientes e leads"],[Bot,"Agentes"],[Activity,"Atividade"],[Settings2,"Configurações"]].map(([Icon,label]: any) =>
        <button key={label} className={section===label ? "nav-item active" : "nav-item"} onClick={()=>setSection(label)}><Icon size={17}/>{label}</button>)}
      <div className="sidebar-bottom"><span className="status-dot"/> Ambiente local <small>Integrações desconectadas</small></div>
    </aside>
    <main className="main">
      <header className="topbar"><div><span className="eyebrow">AGÊNCIA / OPERAÇÕES</span><h1>{section}</h1></div><div className="top-actions"><span className="secure"><ShieldCheck size={15}/> Modo supervisionado</span><div className="avatar">D</div></div></header>
      <section className="welcome"><div><span className="eyebrow light">CENTRAL DE COMANDO</span><h2>Construa. Entregue. Cresça.</h2><p>Gerencie oportunidades, projetos e agentes em um só lugar.</p></div><div className="welcome-icon"><Globe2 size={54}/></div></section>
      <div className="stats">
        <Stat icon={<Users/>} label="Leads cadastrados" value="03" note="Dados demonstrativos"/>
        <Stat icon={<BriefcaseBusiness/>} label="Projetos ativos" value="00" note="Nenhum em execução"/>
        <Stat icon={<Bot/>} label="Agentes definidos" value="08" note="Ainda sem execução"/>
        <Stat icon={<CheckCircle2/>} label="Entregas aprovadas" value="00" note="Aguardando primeiro projeto"/>
      </div>
      <div className="content-grid">
        <section className="panel leads-panel"><div className="panel-heading"><div><h3>Oportunidades recentes</h3><p>Leads de exemplo para validar o fluxo</p></div><button className="text-button" onClick={()=>setSection("Clientes e leads")}>Ver todos <ArrowUpRight size={15}/></button></div>
          <div className="search"><Search size={16}/><input placeholder="Buscar empresa, nicho ou país..." value={query} onChange={e=>setQuery(e.target.value)}/></div>
          <div className="lead-list">{filtered.map(lead=><div className="lead-row" key={lead.company}><div className="company-icon">{lead.company.slice(0,1)}</div><div className="lead-info"><b>{lead.company}</b><span>{lead.niche} · {lead.market}</span></div><div className="lead-right"><b>{lead.score}</b><span>{lead.status}</span></div></div>)}{filtered.length===0&&<p className="empty">Nenhum lead encontrado.</p>}</div>
          <div className="demo-note"><CircleDot size={14}/> Registros fictícios — nenhuma empresa foi contatada.</div>
        </section>
        <section className="panel pipeline"><div className="panel-heading"><div><h3>Fluxo de trabalho</h3><p>Da descoberta à entrega</p></div></div>
          {["Prospecção","Pesquisa e qualificação","Design e briefing","Desenvolvimento","Testes de qualidade","Aprovação e proposta","Entrega ao cliente"].map((s,i)=><div className="pipeline-step" key={s}><span className="step-number">{String(i+1).padStart(2,"0")}</span><span>{s}</span><span className="step-state">Pendente</span></div>)}
        </section>
      </div>
      <section className="panel agents-panel"><div className="panel-heading"><div><h3>Equipe de agentes</h3><p>Funções e responsabilidades planejadas</p></div><span className="count">08 AGENTES</span></div><div className="agent-grid">{agents.map(([name,desc,status])=><div className="agent-card" key={name}><div className="agent-icon"><Bot size={18}/></div><div className="agent-copy"><b>{name}</b><span>{desc}</span><small>{status}</small></div></div>)}</div></section>
      <footer>AI WEB AGENCY <span>·</span> MVP foundation <span>·</span> Nenhuma automação externa ativa</footer>
    </main>
  </div>;
}

function Stat({icon,label,value,note}: {icon: ReactNode;label:string;value:string;note:string}) {
  return <div className="stat-card"><div className="stat-top">{icon}<span>{label}</span></div><strong>{value}</strong><small>{note}</small></div>;
}