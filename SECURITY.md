# Política de segurança

## Por que este arquivo importa mais aqui do que no projeto médio

Diário Escolar guarda **dados pessoais de crianças e adolescentes**: nome,
matrícula, frequência, ocorrências disciplinares, notas, e o contato dos
responsáveis. Sob a LGPD, dado de menor de idade tem proteção reforçada
(art. 14), e uma falha aqui não vaza métrica de produto — vaza o registro
disciplinar de um aluno de doze anos.

O código ser aberto não muda isso. O que o código aberto muda é que a falha pode
ser encontrada por alguém de fora, e é para essa pessoa que este documento
existe.

## Como relatar

**Não abra issue pública.** Use o canal privado do próprio GitHub:

> aba **Security** do repositório → **Report a vulnerability**

Isso cria um relato que só os mantenedores enxergam, e permite discutir a
correção antes de qualquer coisa virar pública.

Se o canal privado estiver indisponível, abra uma issue **sem detalhes
técnicos**, dizendo apenas que encontrou algo e pedindo um contato — e espere a
resposta antes de descrever a falha.

### O que ajuda no relato

- O que você conseguiu fazer, em uma frase.
- Os passos para reproduzir.
- O impacto: que dado fica exposto, ou que ação indevida fica possível.
- Versão, commit ou URL onde você testou.

Prova de conceito é bem-vinda. **Não** use dados reais de ninguém para
demonstrar.

## O que esperar

Este é um projeto mantido por uma pessoa, em tempo não integral. Sem SLA, e sem
programa de recompensa — não há dinheiro envolvido. O que existe é o
compromisso de responder, corrigir o que for real e dar crédito a quem relatou,
se a pessoa quiser.

Peço o tempo de correção antes da divulgação pública. Se eu não responder,
divulgue — projeto abandonado não é motivo para usuário ficar exposto.

## Escopo

**Interessa:** qualquer coisa que permita ler ou escrever dado de uma escola
estando em outra (quebra do escopo por tenant), ler dado de um aluno sem vínculo
com ele (o portal do responsável), escalar privilégio entre perfis, burlar a
autenticação, injeção de SQL, XSS, e exposição de segredo no código ou nos logs.

**Não interessa:** resultado bruto de scanner sem impacto demonstrado, falta de
cabeçalho de segurança sem exploração, e engenharia social.

## O que já está no lugar

Isto não é promessa de que o sistema é seguro — é o mapa do que foi pensado,
para você não gastar tempo redescobrindo:

- Escopo por escola no queryset (`EscopoEscolaMixin`) e guard contra IDOR nos
  serializers com FK de escola (`validate_escola_do_usuario`).
- Permissões por perfil, com admin e direção separados de professor e inspetor.
- JWT com rotação e blacklist no logout; rate limit no login.
- O portal do responsável autentica contra um **modelo separado**, e os tokens
  dos dois lados se recusam mutuamente — um token de responsável apresentado num
  endpoint do staff é rejeitado, com teste nos dois sentidos.
- Audit log (`django-simple-history`) nos modelos do núcleo.
- Senhas em PBKDF2-SHA256.
- Rotas sem autenticação de usuário são **duas** (webhook do gateway de
  pagamento e disparo de tarefas periódicas); as duas comparam token com
  `compare_digest` e têm lista de permissão do que pode ser executado.
- Neutralização de fórmula nos exports de planilha, contra injeção de fórmula
  em Excel e LibreOffice.
- Sentry configurado com `send_default_pii=False`.

## Limitações conhecidas

Ditas aqui porque escondê-las não protege ninguém:

- O token fica em `localStorage`, não em cookie `httpOnly`. Endurecer isso está
  no roadmap (FASE 5, item 15).
- A adequação formal à LGPD — política de retenção, registro de tratamento,
  canal do titular — **não está feita**. É o mesmo item 15.
- O ambiente de demonstração roda em plano gratuito, com dados fictícios. Não
  use dado real de aluno nele.
