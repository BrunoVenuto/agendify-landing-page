import React, { useState, useEffect } from "react";
import {
  CheckCircle2,
  MessageSquare,
  Calendar,
  Clock,
  AlertCircle,
  ChevronDown,
  ChevronUp,
  Star,
  Smartphone,
  Bell,
  Check,
} from "lucide-react";

// --- Components ---

const Navbar: React.FC = () => (
  <nav className="fixed top-0 left-0 right-0 z-50 bg-slate-950/80 backdrop-blur-md border-b border-slate-800">
    <div className="max-w-7xl mx-auto px-4 h-16 flex items-center justify-between">
      <div className="flex items-center gap-2">
        <div className="w-8 h-8 bg-yellow-400 rounded-lg flex items-center justify-center">
          <Calendar className="text-slate-950 w-5 h-5" />
        </div>
        <span className="font-bold text-xl tracking-tight">Agendify</span>
      </div>
      <div className="hidden md:flex items-center gap-6">
        <a
          href="#problema"
          className="text-slate-400 hover:text-white transition-colors"
        >
          Dores
        </a>
        <a
          href="#solucao"
          className="text-slate-400 hover:text-white transition-colors"
        >
          Solução
        </a>
        <a
          href="#beneficios"
          className="text-slate-400 hover:text-white transition-colors"
        >
          Benefícios
        </a>
        <a
          href="#faq"
          className="text-slate-400 hover:text-white transition-colors"
        >
          FAQ
        </a>
      </div>
      <a
        href="https://wa.me/5531995453632?text=Olá,%20vi%20sua%20página%20e%20gostaria%20de%20usar%20o%20Agendify,%20pode%20me%20dar%20mais%20informações?"
        target="_blank"
        rel="noopener noreferrer"
        className="bg-yellow-400 text-slate-950 px-3 py-1.5 md:px-4 md:py-2 rounded-full font-bold text-[10px] md:text-sm hover:bg-yellow-300 transition-all yellow-glow whitespace-nowrap"
      >
        CRIAR AGENDA
      </a>
    </div>
  </nav>
);

const Hero: React.FC = () => (
  <section className="relative pt-32 pb-20 overflow-hidden chaos-bg">
    <div className="max-w-7xl mx-auto px-4 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
      <div className="z-10">
        <div className="inline-flex items-center gap-2 bg-slate-800/50 border border-slate-700 px-3 py-1 rounded-full text-xs font-semibold text-yellow-400 mb-6 uppercase tracking-wider">
          <span className="relative flex h-2 w-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-yellow-400 opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2 w-2 bg-yellow-500"></span>
          </span>
          Recupere seu tempo hoje
        </div>
        <h1 className="text-4xl md:text-6xl font-extrabold leading-tight mb-6">
          Sua agenda cheia —{" "}
          <span className="text-yellow-400">sem correr atrás</span> de mensagem
          no WhatsApp
        </h1>
        <p className="text-lg md:text-xl text-slate-400 mb-8 leading-relaxed">
          Chega de “sumiu”, “esqueceu” e horário vazio. Com o Agendify, seus
          clientes agendam 24h e você recebe confirmação e organização em um só
          lugar.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 mb-4">
          <a
            href="https://wa.me/5531995453632?text=Olá,%20vi%20sua%20página%20e%20gostaria%20de%20usar%20o%20Agendify,%20pode%20me%20dar%20mais%20informações?"
            target="_blank"
            rel="noopener noreferrer"
            className="bg-yellow-400 text-slate-950 px-6 py-4 md:px-8 md:py-4 rounded-xl font-bold text-base md:text-lg hover:bg-yellow-300 transition-all yellow-glow flex items-center justify-center gap-2 group w-full sm:w-auto"
          >
            CRIAR MINHA AGENDA PÚBLICA
            <CheckCircle2 className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
          </a>
        </div>
        <p className="text-sm text-slate-500">
          Leva poucos minutos pra começar.
        </p>
      </div>

      <div className="relative">
        <div className="absolute -inset-4 bg-yellow-400/10 blur-3xl rounded-full"></div>
        <div className="relative bg-slate-900 border border-slate-800 rounded-3xl p-4 shadow-2xl">
          <img
            src={`${import.meta.env.BASE_URL}assets/agendamento%20confirmado.png`}
            alt="Profissional atendendo"
            className="rounded-2xl w-full h-auto object-cover opacity-80"
          />
          <div className="absolute -bottom-6 -left-6 bg-slate-800 border border-slate-700 p-4 rounded-2xl shadow-xl animate-bounce">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-green-500 rounded-full flex items-center justify-center">
                <Check className="text-white w-6 h-6" />
              </div>
              <div>
                <p className="text-xs text-slate-400">Notificação</p>
                <p className="text-sm font-bold">Agendamento confirmado!</p>
              </div>
            </div>
          </div>
          <div className="absolute top-10 -right-4 bg-yellow-400 p-3 rounded-xl shadow-lg rotate-3">
            <p className="text-slate-950 font-bold text-xs">3 Passos:</p>
            <p className="text-slate-950 text-[10px] font-medium leading-tight">
              Escolher serviço → <br /> Escolher horário → <br /> Confirmar
            </p>
          </div>
        </div>
      </div>
    </div>
  </section>
);

const ProblemSection: React.FC = () => (
  <section
    id="problema"
    className="py-24 bg-slate-950 relative overflow-hidden"
  >
    <div className="max-w-7xl mx-auto px-4">
      <div className="text-center mb-16">
        <h2 className="text-3xl md:text-5xl font-bold mb-4">
          Você já viveu isso?
        </h2>
        <p className="text-slate-400 max-w-2xl mx-auto">
          O caos de tentar gerenciar seu negócio apenas pelo WhatsApp e no
          papel.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
        {[
          {
            quote: "Perdi o agendamento porque não recebi nenhum aviso.",
            icon: <AlertCircle className="w-6 h-6 text-red-400" />,
            author: "Profissional frustrada",
          },
          {
            quote: "A cliente nem deu satisfação e perdi dois horários.",
            icon: <MessageSquare className="w-6 h-6 text-orange-400" />,
            author: "Dono de barbearia",
          },
          {
            quote: "Antes era tudo no papel e eu vivia perdida.",
            icon: <Calendar className="w-6 h-6 text-yellow-400" />,
            author: "Esteticista",
          },
        ].map((item, idx) => (
          <div
            key={idx}
            className="bg-slate-900/50 border border-slate-800 p-8 rounded-2xl hover:bg-slate-900 transition-colors"
          >
            <div className="mb-4">{item.icon}</div>
            <p className="text-lg italic text-slate-300 mb-6">"{item.quote}"</p>
            <p className="text-sm text-slate-500 font-medium">
              — {item.author}
            </p>
          </div>
        ))}
      </div>

      <div className="bg-slate-900 border border-slate-800 rounded-3xl p-8 lg:p-12 flex flex-col lg:flex-row items-center gap-12">
        <div className="lg:w-1/2">
          <h3 className="text-2xl md:text-3xl font-bold mb-6">
            Apagando incêndio todo dia?
          </h3>
          <p className="text-slate-400 mb-6 text-lg leading-relaxed">
            No fim do dia, dá aquela sensação de estar sempre correndo atrás do
            prejuízo. E o pior: quando você demora a responder, o cliente não
            espera — ele agenda com a concorrência.
          </p>
          <ul className="space-y-4">
            <li className="flex items-start gap-3 text-slate-300">
              <AlertCircle className="w-5 h-5 text-red-500 mt-1 flex-shrink-0" />
              <span>Clientes que esquecem de desmarcar</span>
            </li>
            <li className="flex items-start gap-3 text-slate-300">
              <AlertCircle className="w-5 h-5 text-red-500 mt-1 flex-shrink-0" />
              <span>Horas perdidas no WhatsApp respondendo "tem horário?"</span>
            </li>
            <li className="flex items-start gap-3 text-slate-300">
              <AlertCircle className="w-5 h-5 text-red-500 mt-1 flex-shrink-0" />
              <span>Agenda de papel que rasga, molha ou some</span>
            </li>
          </ul>
        </div>
        <div className="lg:w-1/2 relative">
          <img
            src={`${import.meta.env.BASE_URL}assets/pessoa%20estress.png`}
            onError={(e) => {
              (e.currentTarget as HTMLImageElement).src =
                `${import.meta.env.BASE_URL}assets/pessoa%20estressadacom%20agenda.png`;
            }}
            alt="Caos na agenda"
            className="rounded-2xl shadow-lg border-4 border-slate-800"
          />
          <div className="absolute inset-0 bg-slate-950/40 flex items-center justify-center backdrop-blur-[1px] rounded-2xl">
            <p className="bg-red-500 text-white px-4 py-2 rounded-lg font-bold shadow-xl rotate-3">
              ESSA É A SUA DOR ATUAL?
            </p>
          </div>
        </div>
      </div>
    </div>
  </section>
);

const SolutionSection: React.FC = () => (
  <section id="solucao" className="py-24 bg-slate-900">
    <div className="max-w-7xl mx-auto px-4">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
        <div className="order-2 lg:order-1 relative">
          <img
            src={`${import.meta.env.BASE_URL}assets/agenda%20organizada.png`}
            alt="Dashboard do Agendify"
            className="rounded-3xl shadow-2xl border border-slate-800"
          />
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full max-w-[300px] bg-slate-950 border border-slate-700 rounded-2xl p-4 shadow-3xl">
            <div className="flex items-center justify-between mb-4">
              <h4 className="font-bold text-sm">Sua Agenda</h4>
              <span className="text-[10px] text-green-400 flex items-center gap-1">
                <span className="w-1.5 h-1.5 bg-green-400 rounded-full"></span>{" "}
                Online
              </span>
            </div>
            <div className="space-y-3">
              {[1, 2, 3].map((i) => (
                <div
                  key={i}
                  className="bg-slate-900 p-2 rounded-lg flex items-center justify-between border border-slate-800"
                >
                  <div className="flex items-center gap-2">
                    <div className="w-6 h-6 bg-slate-700 rounded-full"></div>
                    <span className="text-[10px] text-slate-300">
                      Cliente #{i}
                    </span>
                  </div>
                  <span className="text-[10px] bg-green-900/50 text-green-400 px-2 rounded">
                    09:00h
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="order-1 lg:order-2">
          <div className="w-16 h-1 w-20 bg-yellow-400 mb-6 rounded-full"></div>
          <h2 className="text-3xl md:text-5xl font-bold mb-8 leading-tight">
            O Agendify é a sua{" "}
            <span className="text-yellow-400">agenda pública</span>{" "}
            profissional.
          </h2>
          <div className="space-y-6 text-lg text-slate-400">
            <p>
              Você cria seus horários e serviços uma única vez. Seu cliente
              acessa seu link exclusivo e marca sozinho — a qualquer hora do dia
              ou da noite.
            </p>
            <p className="font-semibold text-slate-200">
              E você fica com tudo organizado, sem depender de trocas infinitas
              de mensagens.
            </p>
          </div>

          <div className="mt-10 p-6 bg-slate-800/50 rounded-2xl border border-slate-700 flex items-center gap-4">
            <img
              src="https://picsum.photos/seed/avatar/100/100"
              className="w-14 h-14 rounded-full border-2 border-yellow-400"
            />
            <div>
              <p className="text-sm font-bold text-slate-100">
                "Trouxe profissionalismo ao meu negócio."
              </p>
              <p className="text-xs text-slate-500">
                Bruna, Proprietária de Estúdio
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
);

const Benefits: React.FC = () => {
  const benefits = [
    {
      title: "MENOS FALTAS E MENOS “ESQUECI”",
      desc: "Você configura lembretes e confirmações automáticas por WhatsApp/E-mail e reduz os horários vazios drasticamente.",
      feature: "Lembretes e confirmação automática",
      icon: <Bell className="w-10 h-10 text-yellow-400" />,
      mockup: (
        <div className="bg-white text-slate-900 p-3 rounded-xl shadow-xl border border-slate-100 max-w-[180px]">
          <p className="text-[10px] font-bold text-slate-500 uppercase mb-1">
            Notificação
          </p>
          <p className="text-xs font-bold leading-tight mb-2">
            Confirma seu horário hoje às 14h?
          </p>
          <div className="flex gap-2">
            <button className="bg-green-500 text-white text-[10px] px-3 py-1 rounded-full font-bold">
              SIM
            </button>
            <button className="bg-slate-200 text-slate-600 text-[10px] px-3 py-1 rounded-full font-bold">
              NÃO
            </button>
          </div>
        </div>
      ),
    },
    {
      title: "AGENDE 24H — MESMO OFF-LINE",
      desc: "O cliente marca “de madrugada” se quiser. Você não perde venda no vácuo enquanto dorme ou atende outro cliente.",
      feature: "Link público de agendamento",
      icon: <Clock className="w-10 h-10 text-yellow-400" />,
      mockup: (
        <div className="bg-slate-950 p-4 rounded-2xl border border-slate-800 max-w-[160px]">
          <div className="flex justify-between items-center mb-4">
            <Smartphone className="w-4 h-4 text-slate-600" />
            <span className="text-[8px] text-slate-500">23:47</span>
          </div>
          <div className="w-full h-8 bg-yellow-400/20 rounded-lg flex items-center justify-center mb-2">
            <span className="text-[10px] text-yellow-400 font-bold">
              Agendar agora
            </span>
          </div>
          <div className="space-y-1">
            <div className="w-full h-1 bg-slate-800 rounded"></div>
            <div className="w-2/3 h-1 bg-slate-800 rounded"></div>
          </div>
        </div>
      ),
    },
    {
      title: "TUDO NUM LUGAR SÓ (SEM BAGUNÇA)",
      desc: "Nada de “voltar pro login e sumir o agendamento” ou ficar sem registro. Histórico completo de cada cliente.",
      feature: "Registro e histórico centralizado",
      icon: <CheckCircle2 className="w-10 h-10 text-yellow-400" />,
      mockup: (
        <div className="bg-slate-900 p-3 rounded-xl border border-slate-800 max-w-[200px]">
          <p className="text-[10px] font-bold text-slate-500 mb-2">
            Últimos Agendamentos
          </p>
          <div className="space-y-2">
            {[1, 2].map((i) => (
              <div
                key={i}
                className="flex items-center justify-between gap-2 border-b border-slate-800 pb-1"
              >
                <span className="text-[10px]">Marina Silva</span>
                <span className="text-[8px] bg-green-500/20 text-green-400 px-1 rounded">
                  Confirmado
                </span>
              </div>
            ))}
          </div>
        </div>
      ),
    },
  ];

  return (
    <section id="beneficios" className="py-24 bg-slate-950">
      <div className="max-w-7xl mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-bold mb-4">
            Por que escolher o Agendify?
          </h2>
          <p className="text-slate-400">
            Três pilares que vão mudar o seu dia a dia.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {benefits.map((b, idx) => (
            <div
              key={idx}
              className="bg-slate-900/40 border border-slate-800 p-8 rounded-3xl hover:border-yellow-400/30 transition-all flex flex-col h-full group"
            >
              <div className="mb-6 group-hover:scale-110 transition-transform">
                {b.icon}
              </div>
              <h3 className="text-xl font-bold mb-4">{b.title}</h3>
              <p className="text-slate-400 mb-6 flex-grow">{b.desc}</p>
              <div className="bg-slate-800/50 p-3 rounded-xl mb-6 flex items-center gap-2">
                <Check className="w-4 h-4 text-green-400" />
                <span className="text-xs font-semibold text-slate-300">
                  {b.feature}
                </span>
              </div>
              <div className="flex justify-center h-32 items-end">
                {b.mockup}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

const SocialProof: React.FC = () => (
  <section className="py-24 bg-slate-900 overflow-hidden">
    <div className="max-w-7xl mx-auto px-4 text-center">
      <h2 className="text-3xl font-bold mb-12">
        Profissionais que já estão no controle
      </h2>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-20">
        {[
          {
            text: "Nunca mais perdi cliente por esquecimento. O lembrete automático salva vidas!",
            author: "Amanda, Nail Designer",
          },
          {
            text: "Trouxe praticidade pro meu salão e minhas clientes elogiam muito o agendamento online.",
            author: "Ricardo, Barber Shop",
          },
          {
            text: "A facilidade de marcar de madrugada sem eu precisar responder na hora é o maior ganho.",
            author: "Clínica Pet Feliz",
          },
        ].map((item, i) => (
          <div
            key={i}
            className="bg-slate-850 p-6 rounded-2xl border border-slate-800 text-left relative"
          >
            <div className="flex text-yellow-400 mb-4">
              {[1, 2, 3, 4, 5].map((s) => (
                <Star key={s} className="w-4 h-4 fill-current" />
              ))}
            </div>
            <p className="text-slate-300 italic mb-4">"{item.text}"</p>
            <p className="text-sm font-bold text-slate-500">— {item.author}</p>
          </div>
        ))}
      </div>

      <div className="flex flex-wrap justify-center items-center gap-8 md:gap-16 opacity-50">
        <div className="text-xl font-bold text-slate-500 uppercase tracking-tighter">
          SALÃO
        </div>
        <div className="text-xl font-bold text-slate-500 uppercase tracking-tighter">
          PETSHOP
        </div>
        <div className="text-xl font-bold text-slate-500 uppercase tracking-tighter">
          CLÍNICA
        </div>
        <div className="text-xl font-bold text-slate-500 uppercase tracking-tighter">
          PERSONAL
        </div>
        <div className="text-xl font-bold text-slate-500 uppercase tracking-tighter">
          SPA
        </div>
      </div>

      <div className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-8">
        <div>
          <p className="text-4xl font-extrabold text-yellow-400">+10k</p>
          <p className="text-sm text-slate-500">Agendamentos/Mês</p>
        </div>
        <div>
          <p className="text-4xl font-extrabold text-yellow-400">98%</p>
          <p className="text-sm text-slate-500">Satisfação</p>
        </div>
        <div>
          <p className="text-4xl font-extrabold text-yellow-400">+500</p>
          <p className="text-sm text-slate-500">Empresas</p>
        </div>
        <div>
          <p className="text-4xl font-extrabold text-yellow-400">24/7</p>
          <p className="text-sm text-slate-500">Suporte</p>
        </div>
      </div>
    </div>
  </section>
);

const CTABlock: React.FC = () => (
  <section className="py-24 bg-yellow-400">
    <div className="max-w-5xl mx-auto px-4 text-center flex flex-col items-center">
      <h2 className="text-slate-950 text-3xl md:text-5xl font-extrabold mb-8 leading-tight">
        Pronto para parar de perder horário por falta de confirmação?
      </h2>
      <div className="flex flex-col md:flex-row items-center gap-12 mb-12">
        <div className="text-left max-w-sm">
          <p className="text-slate-900 text-lg mb-6 font-medium">
            Sem complicação. Você cria sua conta, cadastra seus serviços e já
            pode divulgar o link para seus clientes hoje mesmo.
          </p>
          <a
            href="https://wa.me/5531995453632?text=Olá,%20vi%20sua%20página%20e%20gostaria%20de%20usar%20o%20Agendify,%20pode%20me%20dar%20mais%20informações?"
            target="_blank"
            rel="noopener noreferrer"
            className="bg-slate-950 text-white w-full md:w-auto px-8 py-5 rounded-2xl font-bold text-xl hover:bg-slate-800 transition-all shadow-2xl flex items-center justify-center gap-3"
          >
            QUERO MINHA AGENDA NO AR
            <Check className="w-6 h-6" />
          </a>
        </div>
        <div className="bg-white p-4 rounded-3xl shadow-2xl border-4 border-slate-950 rotate-3 group hover:rotate-0 transition-transform">
          <div className="w-32 h-32 bg-slate-950 rounded-xl flex items-center justify-center text-white">
            <span className="text-xs font-bold text-center">
              SCAN QR
              <br />
              CODE
            </span>
          </div>
          <p className="text-slate-950 font-bold text-sm mt-3 text-center">
            É rápido e fácil
          </p>
        </div>
      </div>
    </div>
  </section>
);

const FAQ: React.FC = () => {
  const [openIdx, setOpenIdx] = useState<number | null>(0);

  const questions = [
    {
      q: "Meus clientes conseguem marcar sozinhos pelo celular?",
      a: "Sim! O Agendify foi feito para ser 100% responsivo. Você divulga seu link público (no Instagram, WhatsApp, etc.) e o cliente escolhe o melhor horário em segundos, sem baixar nada.",
    },
    {
      q: "Dá pra usar em salão, personal, petshop e clínica?",
      a: "Com certeza. O sistema é flexível: você configura seus próprios serviços, duração de cada atendimento, horários de pausa e regras específicas do seu negócio.",
    },
    {
      q: "E se o cliente faltar?",
      a: "Nós ajudamos a evitar isso com lembretes automáticos. Se mesmo assim ele precisar desmarcar, o sistema libera o horário automaticamente para novos clientes, permitindo que você preencha encaixes com rapidez.",
    },
    {
      q: "Preciso baixar algum programa no computador?",
      a: "Não. O Agendify funciona totalmente na nuvem. Você acessa pelo navegador do seu celular ou computador de onde estiver.",
    },
  ];

  return (
    <section id="faq" className="py-24 bg-slate-950">
      <div className="max-w-3xl mx-auto px-4">
        <h2 className="text-3xl font-bold mb-12 text-center">
          Dúvidas Frequentes
        </h2>
        <div className="space-y-4">
          {questions.map((item, i) => (
            <div
              key={i}
              className="border border-slate-800 rounded-2xl overflow-hidden"
            >
              <button
                onClick={() => setOpenIdx(openIdx === i ? null : i)}
                className="w-full flex items-center justify-between p-6 text-left bg-slate-900/50 hover:bg-slate-900 transition-colors"
              >
                <span className="font-bold pr-4">{item.q}</span>
                {openIdx === i ? (
                  <ChevronUp className="w-5 h-5 text-yellow-400" />
                ) : (
                  <ChevronDown className="w-5 h-5 text-slate-500" />
                )}
              </button>
              {openIdx === i && (
                <div className="p-6 text-slate-400 bg-slate-900/30 border-t border-slate-800 leading-relaxed">
                  {item.a}
                </div>
              )}
            </div>
          ))}
        </div>

        <div className="mt-16 flex justify-center gap-12 opacity-50">
          <Smartphone className="w-10 h-10" />
          <Calendar className="w-10 h-10" />
          <Bell className="w-10 h-10" />
        </div>
      </div>
    </section>
  );
};

const Footer: React.FC = () => (
  <footer className="py-12 bg-slate-950 border-t border-slate-800 text-slate-400">
    <div className="max-w-7xl mx-auto px-4 grid grid-cols-1 md:grid-cols-2 gap-12">
      <div>
        <div className="flex items-center gap-2 mb-6">
          <div className="w-8 h-8 bg-yellow-400 rounded-lg flex items-center justify-center">
            <Calendar className="text-slate-950 w-5 h-5" />
          </div>
          <span className="font-bold text-xl tracking-tight text-white">
            Agendify
          </span>
        </div>
        <p className="mb-6 max-w-sm">
          Transformando a gestão de pequenos negócios através da organização e
          tecnologia acessível.
        </p>
        <div className="space-y-2 text-sm">
          <p>Sete Lagoas/MG</p>
          <p>
            WhatsApp: <span className="text-white">(31) 99545-3632</span>
          </p>
          <p>
            E-mail:{" "}
            <span className="text-white underline">
              brunovlviana41@gmail.com
            </span>
          </p>
        </div>
      </div>
      <div className="flex flex-col md:items-end justify-center">
        <a
          href="https://wa.me/5531995453632?text=Olá,%20vi%20sua%20página%20e%20gostaria%20de%20usar%20o%20Agendify,%20pode%20me%20dar%20mais%20informações?"
          target="_blank"
          rel="noopener noreferrer"
          className="bg-yellow-400 text-slate-950 px-8 py-4 rounded-xl font-bold text-lg hover:bg-yellow-300 transition-all yellow-glow mb-4"
        >
          CRIAR MINHA AGENDA PÚBLICA AGORA
        </a>
        <p className="text-xs uppercase tracking-widest font-bold">
          © 2026 AGENDIFY - Todos os direitos reservados
        </p>
      </div>
    </div>
  </footer>
);

export default function App() {
  return (
    <div className="min-h-screen bg-slate-950 selection:bg-yellow-400/30 selection:text-yellow-400">
      <Navbar />
      <main>
        <Hero />
        <ProblemSection />
        <SolutionSection />
        <Benefits />
        <SocialProof />
        <CTABlock />
        <FAQ />
      </main>
      <Footer />
    </div>
  );
}
