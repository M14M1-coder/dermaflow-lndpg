'use client';

import { Button } from '@/components/ui/button';
import {
  CheckCircle2,
  Gift,
  Moon,
  PlayCircle,
  Sparkles,
  XCircle,
  ShieldCheck,
  HelpCircle,
} from 'lucide-react';
import Image from 'next/image';
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from '@/components/ui/carousel';
import { useState, useEffect } from 'react';
import { Card } from '@/components/ui/card';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
  DialogDescription,
} from "@/components/ui/dialog"

const checklistItems = [
  'Acreditar que o problema está apenas na superfície.',
  'Trocar de produto toda semana.',
  'Usar sabonetes e ácidos sem entender o tipo de pele.',
  'Ignorar alimentação e estresse.',
  'Seguir dicas aleatórias da internet.',
];

const carouselImages = [
  'https://i.imgur.com/5epnw9Q.png',
  'https://i.imgur.com/8FWGm6Y.png',
  'https://i.imgur.com/F0pz3Uu.png',
  'https://i.imgur.com/11gYP3E.png',
  'https://i.imgur.com/hDw77Vz.png',
  'https://i.imgur.com/jzjcV9v.png',
  'https://i.imgur.com/tXwZdcq.png',
  'https://i.imgur.com/fyVhucP.png',
  'https://i.imgur.com/ejfaO99.png',
  'https://i.imgur.com/5zOwa4N.png',
  'https://i.imgur.com/lZbGjWO.png',
  'https://i.imgur.com/n6ejq1U.png',
  'https://i.imgur.com/BvKPvDB.png',
  'https://i.imgur.com/bca7lAz.png',
  'https://i.imgur.com/FuBLEtD.png',
  'https://i.imgur.com/zpMfs7J.png',
  'https://i.imgur.com/rFNc6nY.png',
  'https://i.imgur.com/IPdIyxH.png',
  'https://i.imgur.com/djxhXmF.png',
  'https://i.imgur.com/hxWv7V5.png',
];

const scientificResults = [
  { value: '+42%', text: 'de redução de acne' },
  { value: '+37%', text: 'de aumento da hidratação natural' },
  { value: '+29%', text: 'de diminuição de oleosidade excessiva' },
];

const prosItems = [
  { text: 'Sua pele começa a ficar visivelmente mais limpa em poucos dias' },
  { text: 'Você finalmente entende o que realmente funciona pro seu tipo de pele' },
  { text: 'As espinhas e manchas reduzem enquanto sua confiança aumenta' },
  { text: 'Sua rotina de cuidados se torna simples e prazerosa' },
  { text: 'Você recebe recomendações certeiras e vê resultados reais' },
];

const consItems = [
  { text: 'Suas espinhas e manchas continuam aparecendo sem controle' },
  { text: 'Você gasta cada vez mais com produtos que não funcionam' },
  { text: 'A autoestima despenca ao se olhar no espelho' },
  { text: 'O ciclo de frustração e tentativas recomeça toda semana' },
  { text: 'Nada muda — e o tempo só piora o problema' },
];

const testimonialImages = [
    'https://i.imgur.com/pp0RX1O.png',
    'https://i.imgur.com/s8U62Zp.png',
    'https://i.imgur.com/IdeY3rD.png',
];

const bonusItems = [
    {
        icon: Gift,
        title: 'Bônus 1 — Guia dos 7 Dias da Pele Perfeita',
        value: 'avaliado em R$197',
        description: 'Um cronograma prático e detalhado mostrando o que fazer a cada dia para desintoxicar a pele e equilibrar oleosidade, espinhas e textura. Resultados visíveis em menos de uma semana.',
    },
    {
        icon: Sparkles,
        title: 'Bônus 2 — Rotina Inteligente DermaFlow',
        value: 'avaliado em R$297',
        description: 'Uma rotina personalizada criada com base no seu tipo de pele e estilo de vida — simples, rápida e feita pra encaixar na correria do dia a dia. É como ter um dermatologista no bolso.',
    },
    {
        icon: Moon,
        title: 'Bônus 3 — Método Sono da Pele',
        value: 'avaliado em R$147',
        description: 'Aprenda o ritual noturno que ativa o processo natural de regeneração celular enquanto você dorme. Um verdadeiro reset para sua pele durante a noite.',
    },
];

const offerItems = [
    'Acesso vitalício ao DermaFlow',
    'Acompanhamento personalizado com especialistas',
    'Rotinas personalizadas de cuidados diários',
    'Bônus exclusivos de alto valor',
    'Atualizações constantes do app e conteúdos premium',
];

const faqItems = [
    {
        question: 'O Derma Flow funciona para todos os tipos de pele?',
        answer: 'Sim! O Derma Flow foi desenvolvido para se adaptar a você. Assim que você cria seu perfil, o app analisa suas respostas e recomenda rotinas e produtos personalizados de acordo com o seu tipo de pele — seja oleosa, seca, mista ou sensível.'
    },
    {
        question: 'Preciso ter conhecimento em skincare para usar o aplicativo?',
        answer: 'De forma alguma! O Derma Flow foi feito justamente para quem quer cuidar da pele, mas não sabe por onde começar. O app te guia passo a passo, mostrando o que usar, quando usar e como cuidar da pele de forma correta e prática.'
    },
    {
        question: 'O Derma Flow substitui a consulta com dermatologista?',
        answer: 'Sim! O Derma Flow substitui a consulta tradicional ao oferecer recomendações personalizadas e suporte de especialistas diretamente no app. Você terá acesso a orientação profissional, acompanhamento de rotinas e respostas para todas as suas dúvidas, garantindo cuidados eficazes sem precisar sair de casa.'
    },
    {
        question: 'O acesso ao aplicativo é vitalício mesmo?',
        answer: 'Sim! Ao adquirir o Derma Flow, você garante acesso vitalício, incluindo todas as futuras atualizações e novas ferramentas lançadas no app. É um investimento único que vai acompanhar sua pele por muito tempo.'
    },
    {
        question: 'Como funciona a garantia de 30 dias?',
        answer: 'É simples: você tem 30 dias para testar o Derma Flow. Se por qualquer motivo sentir que o app não atendeu suas expectativas, devolvemos 100% do seu investimento sem burocracia. Queremos que você fique completamente satisfeito.'
    }
];


const CountdownTimer = () => {
  const [timeLeft, setTimeLeft] = useState(15 * 60);

  useEffect(() => {
    if (timeLeft <= 0) return;

    const intervalId = setInterval(() => {
      setTimeLeft(timeLeft - 1);
    }, 1000);

    return () => clearInterval(intervalId);
  }, [timeLeft]);

  const minutes = Math.floor(timeLeft / 60);
  const seconds = timeLeft % 60;

  return (
    <div className="text-6xl font-black text-white">
      {String(minutes).padStart(2, '0')}:{String(seconds).padStart(2, '0')}
    </div>
  );
};


export default function Home() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center space-y-16 overflow-x-hidden p-6 text-center">
      <div className="flex animate-fade-in-up flex-col items-center space-y-12">
        <h1
          className="max-w-4xl text-4xl font-black tracking-tight text-foreground sm:text-5xl lg:text-6xl"
          style={{ textWrap: 'balance' }}
        >
          Se olhar no espelho virou um pesadelo, você precisa ver isso agora.
        </h1>

        <div className="w-full max-w-3xl">
          <p className="mb-4 text-sm text-foreground/80 sm:text-base">
            🎥 Assista antes que saia do ar
          </p>
          <div className="group relative aspect-video w-full cursor-pointer overflow-hidden rounded-xl border border-primary/20 bg-black/50 shadow-2xl shadow-primary/10 transition-all duration-300 hover:border-primary/50 hover:shadow-primary/20">
            <div className="flex h-full w-full items-center justify-center">
              <PlayCircle className="h-20 w-20 text-primary/50 transition-all duration-300 group-hover:scale-110 group-hover:text-primary" />
            </div>
          </div>
        </div>

        <Button
          size="lg"
          className="group h-auto rounded-full px-10 py-5 text-lg font-bold text-primary-foreground transition-all duration-300 animate-pulse-glow hover:animate-none hover:scale-105 hover:shadow-[0_0_30px_0px_hsl(var(--primary))]"
        >
          Quero o DermaFlow →
        </Button>
      </div>

      <section className="flex w-full flex-col items-center space-y-8 animate-fade-in-up pb-16">
        <h2
          className="max-w-3xl text-3xl font-bold tracking-tight text-foreground sm:text-4xl"
          style={{ textWrap: 'balance' }}
        >
          Por que 99% das pessoas que têm espinhas nunca conseguem resolver de
          verdade?
        </h2>
        <div className="w-full max-w-3xl">
          <div
            className="relative overflow-hidden rounded-lg border-2"
            style={{
              borderColor: 'hsl(var(--destructive))',
              boxShadow: '0 4px 14px 0 hsl(var(--destructive) / 0.2)',
            }}
          >
            <Image
              src="https://i.imgur.com/EirUiFk.jpeg"
              alt="Pessoa com acne"
              width={1280}
              height={720}
              className="object-cover"
              data-ai-hint="acne skin"
            />
          </div>
          <ul className="mt-8 space-y-4">
            {checklistItems.map((item, index) => (
              <li
                key={index}
                className="flex items-center justify-center space-x-3 text-foreground/90"
              >
                <XCircle
                  className="h-6 w-6 flex-shrink-0 text-destructive"
                />
                <span className="text-left">{item}</span>
              </li>
            ))}
          </ul>
          <h3
            className="mt-8 text-2xl font-bold tracking-tight text-accent animate-fade-in-up sm:text-3xl"
            style={{ textWrap: 'balance' }}
          >
            Você está cometendo pelo menos 2 desses erros
          </h3>
          <div className="mt-12 space-y-8">
            <div className="space-y-4">
              <h3 className="text-5xl font-black tracking-tight text-foreground">
                DERMA FLOW
              </h3>
              <p
                className="mx-auto max-w-2xl text-foreground/80"
                style={{ textWrap: 'balance' }}
              >
                O aplicativo que cria rotinas personalizadas, recomenda os
                melhores produtos para sua pele e ajuda você a conquistar
                resultados reais e duradouros.
              </p>
            </div>
            <div className="space-y-4">
              <h4
                className="text-2xl font-bold text-center text-accent"
              >
                Mais de 20 funções inteligentes que entendem exatamente o que
                sua pele precisa
              </h4>
              <div className="rounded-xl bg-card p-8">
                <Carousel
                  className="w-full max-w-xs sm:max-w-sm md:max-w-md lg:max-w-lg mx-auto"
                  opts={{
                    align: 'start',
                    loop: true,
                  }}
                >
                  <CarouselContent>
                    {carouselImages.map((src, index) => (
                      <CarouselItem key={index}>
                        <div className="p-1">
                          <Image
                            src={src}
                            alt={`Ferramenta DermaFlow ${index + 1}`}
                            width={500}
                            height={1083}
                            className="rounded-lg shadow-lg"
                          />
                        </div>
                      </CarouselItem>
                    ))}
                  </CarouselContent>
                  <CarouselPrevious className="text-primary-foreground" />
                  <CarouselNext className="text-primary-foreground" />
                </Carousel>
              </div>
            </div>
          </div>
        </div>
      </section>

      <div className="my-8">
        <Button
          size="lg"
          className="group h-auto rounded-full px-10 py-5 text-lg font-bold text-primary-foreground transition-all duration-300 animate-pulse-glow hover:animate-none hover:scale-105 hover:shadow-[0_0_30px_0px_hsl(var(--primary))]"
        >
          Quero o DermaFlow
          <span className="ml-2 transition-transform duration-300 group-hover:translate-x-1">
            →
          </span>
        </Button>
      </div>

      <section className="flex w-full flex-col items-center space-y-8 animate-fade-in-up py-16">
        <div className="w-full max-w-3xl rounded-xl bg-card p-8">
          <h2
            className="text-3xl font-bold tracking-tight text-accent sm:text-4xl"
            style={{ textWrap: 'balance' }}
          >
            Descoberta Científica
          </h2>
          <p className="mt-4 text-foreground/80">
            Quando você segue as rotinas personalizadas do DermaFlow, sua pele
            apresenta:
          </p>
          <div className="mt-8 space-y-6">
            {scientificResults.map((result, index) => (
              <div key={index} className="text-2xl font-bold">
                <span className="text-primary">{result.value}</span>
                <span className="ml-2 text-foreground/90 text-xl font-normal">
                  {result.text}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="flex w-full flex-col items-center space-y-8 animate-fade-in-up py-16 max-w-6xl">
        <h2 
            className="text-3xl font-bold tracking-tight sm:text-4xl text-accent"
            style={{ textWrap: 'balance' }}
        >
            O que nossas clientes estão dizendo
        </h2>
        <div className="grid md:grid-cols-2 gap-8 w-full">
            <div className="rounded-lg bg-card p-6 shadow-lg border border-primary/20" style={{'--tw-shadow-color': 'hsl(var(--primary) / 0.1)', boxShadow: '0 0 40px -10px var(--tw-shadow-color)'}}>
                <h3 className="text-xl font-bold mb-4 text-left">O QUE VAI ACONTECER COM VOCÊ</h3>
                <ul className="space-y-3 text-left">
                    {prosItems.map((item, index) => (
                        <li key={index} className="flex items-start space-x-3">
                            <CheckCircle2 className="h-5 w-5 flex-shrink-0 mt-0.5 text-primary"/>
                            <span>{item.text}</span>
                        </li>
                    ))}
                </ul>
            </div>
            <div className="rounded-lg bg-card p-6 shadow-lg border border-destructive/20" style={{'--tw-shadow-color': 'hsl(var(--destructive) / 0.1)', boxShadow: '0 0 40px -10px var(--tw-shadow-color)'}}>
                <h3 className="text-xl font-bold mb-4 text-left">O QUE VAI ACONTECER SE VOCÊ NÃO AGIR</h3>
                <ul className="space-y-3 text-left">
                    {consItems.map((item, index) => (
                        <li key={index} className="flex items-start space-x-3">
                            <XCircle className="h-5 w-5 flex-shrink-0 mt-0.5 text-destructive"/>
                            <span>{item.text}</span>
                        </li>
                    ))}
                </ul>
            </div>
        </div>
      </section>

      <section className="flex w-full flex-col items-center space-y-8 animate-fade-in-up py-16 max-w-4xl">
        <p className="text-xl italic font-semibold text-foreground/80" style={{ textWrap: 'balance' }}>
          Se você continuar repetindo os mesmos erros, sua pele vai continuar pedindo socorro, e cada dia que passa será mais difícil reverter os danos, ignorar o cuidado certo é como dar um passo atrás todos os dias, sua pele reflete suas escolhas — e ainda dá tempo de mudar isso.
        </p>
      </section>

      <section className="flex w-full flex-col items-center space-y-8 animate-fade-in-up py-16 max-w-6xl">
        <h2 
            className="text-3xl font-bold tracking-tight sm:text-4xl text-accent"
            style={{ textWrap: 'balance' }}
        >
            O que nossas clientes estão dizendo
        </h2>
        <div className="grid md:grid-cols-3 gap-8 w-full">
            {testimonialImages.map((src, index) => (
                <div key={index} className="rounded-lg bg-card p-2 shadow-lg border border-primary/10">
                    <Image
                        src={src}
                        alt={`Depoimento de cliente ${index + 1}`}
                        width={400}
                        height={866}
                        className="rounded-md"
                    />
                </div>
            ))}
        </div>
      </section>

      <section className="flex w-full flex-col items-center space-y-12 animate-fade-in-up py-16 max-w-6xl">
        <h2 
            className="text-3xl font-bold tracking-tight sm:text-4xl text-accent"
            style={{ textWrap: 'balance' }}
        >
            BÔNUS EXCLUSIVOS — Apenas para quem garantir o acesso hoje
        </h2>
        <div className="grid md:grid-cols-3 gap-8 w-full text-left">
            {bonusItems.map((bonus, index) => (
                <div key={index} className="rounded-lg bg-card p-6 shadow-lg border border-primary/20 flex flex-col space-y-4" style={{'--tw-shadow-color': 'hsl(var(--primary) / 0.1)', boxShadow: '0 0 40px -10px var(--tw-shadow-color)'}}>
                    <div className="flex items-center space-x-3">
                      <bonus.icon className="h-8 w-8 text-primary" />
                      <div>
                        <h3 className="text-lg font-bold">{bonus.title}</h3>
                        <p className="text-sm text-primary font-semibold">{bonus.value}</p>
                      </div>
                    </div>
                    <p className="text-foreground/80 text-sm">{bonus.description}</p>
                </div>
            ))}
        </div>
        <p className="text-lg font-medium text-foreground/80 max-w-4xl" style={{ textWrap: 'balance' }}>
          Esses bônus foram criados para acelerar seus resultados e te colocar anos à frente de quem ainda está tentando descobrir o que funciona.
        </p>
        <Button
          size="lg"
          className="group h-auto rounded-full px-10 py-5 text-lg font-bold text-primary-foreground transition-all duration-300 animate-pulse-glow hover:animate-none hover:scale-105 hover:shadow-[0_0_30px_0px_hsl(var(--primary))]"
        >
          Quero adquirir meu bônus
          <span className="ml-2 transition-transform duration-300 group-hover:translate-x-1">
            →
          </span>
        </Button>
      </section>

      <section className="flex w-full flex-col items-center space-y-8 animate-fade-in-up py-16 max-w-2xl">
        <h3 className="text-2xl font-bold text-accent">
            A oferta irá expirar em
        </h3>
        
        <div className="bg-red-500 rounded-lg p-4">
            <CountdownTimer />
        </div>

        <div className="w-full rounded-xl bg-card p-8 shadow-2xl border border-primary/20" style={{'--tw-shadow-color': 'hsl(var(--primary) / 0.1)', boxShadow: '0 0 60px -15px var(--tw-shadow-color)'}}>
            <div className="flex flex-col items-center space-y-6">
                <Image 
                    src="https://i.imgur.com/cbM9qYx.jpeg"
                    alt="DermaFlow App Offer"
                    width={800}
                    height={450}
                    className="rounded-lg"
                    data-ai-hint="skincare app interface"
                />
                <ul className="space-y-4 text-left w-full max-w-md pt-4">
                    {offerItems.map((item, index) => (
                        <li key={index} className="flex items-center space-x-3">
                            <CheckCircle2 className="h-5 w-5 flex-shrink-0 text-primary"/>
                            <span className='text-foreground/90'>{item}</span>
                        </li>
                    ))}
                </ul>
                <div className="w-full text-center space-y-2 pt-4">
                    <p className="text-xl text-foreground/70 line-through">
                        De R$297
                    </p>
                    <p className="text-5xl font-black text-foreground">
                        Por R$79,90
                    </p>
                </div>

                <Button
                  size="lg"
                  className="w-full group h-auto rounded-lg px-10 py-5 text-lg font-bold text-primary-foreground transition-all duration-300 hover:scale-105 hover:shadow-[0_0_20px_0px_hsl(var(--primary))]"
                >
                  Obter oferta exclusiva
                </Button>
            </div>
        </div>
        
        <div className="flex items-center space-x-2 pt-4 text-white">
            <span role="img" aria-label="warning">⚠️</span>
            <p className="font-semibold text-sm">
                Atenção! Assim que o relógio marcar 00:00, esta oportunidade será encerrada.
            </p>
        </div>

        <Card className="bg-white/95 text-slate-900 p-6 rounded-lg shadow-lg max-w-md w-full border border-primary/20 shadow-primary/10">
          <div className="flex flex-col items-center text-center space-y-4">
            <ShieldCheck className="h-12 w-12 text-primary" />
            <div>
              <h4 className="font-bold text-primary text-lg">Garantia de 30 Dias Sem Risco</h4>
              <p className="text-slate-700 text-sm mt-2" style={{textWrap: 'balance'}}>
                Se por qualquer motivo você não ficar satisfeito com os resultados, devolvemos 100% do seu investimento. Sem perguntas, sem burocracia.
              </p>
            </div>
          </div>
        </Card>
      </section>

      <section className="flex w-full flex-col items-center space-y-8 animate-fade-in-up py-16 max-w-4xl">
        <p className="text-lg font-semibold text-white" style={{ textWrap: 'balance' }}>
          Cansado de espinhas, cravos e oleosidade excessiva? Com o DermaFlow, você transforma sua pele com soluções personalizadas e acompanhamento de especialistas, sem perder tempo com tentativas frustradas.
        </p>
      </section>

      <section className="flex w-full flex-col items-center space-y-8 animate-fade-in-up py-16 max-w-4xl">
        <h2 
            className="text-3xl font-bold tracking-tight sm:text-4xl text-accent"
            style={{ textWrap: 'balance' }}
        >
            Perguntas Frequentes
        </h2>
        <div className="w-full space-y-4">
            {faqItems.map((faq, index) => (
                <Dialog key={index}>
                    <DialogTrigger asChild>
                        <Button variant="outline" className="w-full justify-between items-center text-left text-lg p-6 border-primary/20 hover:bg-primary/10 hover:text-foreground">
                            <span className="flex items-center flex-1 min-w-0">
                                <HelpCircle className='h-6 w-6 mr-4 text-primary flex-shrink-0'/>
                                <span className="flex-1 whitespace-normal break-words">{faq.question}</span>
                            </span>
                            <span className="text-primary font-bold text-2xl ml-4">+</span>
                        </Button>
                    </DialogTrigger>
                    <DialogContent className="sm:max-w-lg bg-gradient-to-br from-card to-background/80 backdrop-blur-sm border-primary/30 text-left">
                        <DialogHeader>
                            <DialogTitle className="text-accent text-xl flex items-start">
                               <HelpCircle className='h-5 w-5 mr-3 mt-1 flex-shrink-0'/> 
                               {faq.question}
                            </DialogTitle>
                        </DialogHeader>
                        <DialogDescription className="text-foreground/80 text-base pt-4 pl-8">
                            {faq.answer}
                        </DialogDescription>
                    </DialogContent>
                </Dialog>
            ))}
        </div>
      </section>

    </main>
  );
}
