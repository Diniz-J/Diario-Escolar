# Como contribuir

Obrigado pelo interesse. Este documento descreve o que o projeto espera de uma
contribuição. Ele é curto de propósito: as regras que importam são poucas, e as
convenções de código estão no [`CLAUDE.md`](./CLAUDE.md), que é o mapa do
repositório.

## Antes de escrever código

Abra uma issue descrevendo o problema ou a ideia. Isto não é burocracia: o
projeto tem um **posicionamento explícito** — ERP administrativo escolar
procedural, focado em gestão disciplinar, presença e rastreabilidade. Não é LMS,
não é app do aluno, não é EdTech. Uma funcionalidade pode ser boa e mesmo assim
não pertencer aqui, e é melhor descobrir isso antes de você gastar um fim de
semana nela.

O roadmap e o que está deliberadamente fora de escopo estão na seção 5 do
`CLAUDE.md`.

## Ambiente

```bash
python -m venv .venv
pip install -r requirements.txt
cp .env.example .env
python manage.py migrate
python manage.py runserver
```

```bash
npm --prefix frontend install
npm --prefix frontend run dev
```

O banco é PostgreSQL. O `README.md` tem o passo a passo completo, incluindo a
criação do banco e as variáveis de ambiente.

## Antes de abrir o PR

Rode os dois lados. O CI roda exatamente isto, então o que falha aqui falha lá:

```bash
python manage.py check && python manage.py test
```

```bash
npm --prefix frontend test && npm --prefix frontend run lint && npm --prefix frontend run build
```

O `lint` é gate: aviso novo reprova o PR.

## Convenções

**Branch:** `tipo/descricao-em-kebab-case`, criada a partir da `main`
atualizada. Prefixos em uso: `feature/`, `fix/`, `chore/`, `docs/`, `perf/`.
Nunca commite direto na `main`.

**Commits e PRs em inglês**, no formato `tipo: descrição`, sem escopo entre
parênteses. Um commit por mudança lógica, não por arquivo.

**Comentários de código em português.** Sem emojis, em código ou em PR.

**Teste junto.** Funcionalidade nova vem com teste; correção de bug vem com o
teste que reproduz o bug, escrito antes da correção. Teste existente não é
removido sem justificativa no corpo do PR.

**Mudança cirúrgica.** Toque no que a tarefa exige. Código morto que você
encontrou pelo caminho: mencione no PR, não apague. Refatoração vai em PR
próprio, senão o diff da correção some no meio dela.

## Sobre autoria gerada por IA

Se você usou um assistente para escrever parte da contribuição, tudo bem — mas
**não** adicione trailer `Co-Authored-By` de ferramenta de IA no commit nem
assinatura de geração no corpo do PR. O commit é seu, e a responsabilidade pelo
que ele faz também.

## Licença

Ao contribuir, você concorda que sua contribuição será licenciada sob a
[GNU AGPL-3.0](./LICENSE), a mesma licença do projeto.

Vale entender o que isso significa, porque a AGPL não é a MIT: quem rodar este
sistema **como serviço acessível pela rede** é obrigado a oferecer o código-fonte
— inclusive as modificações — aos usuários desse serviço. Foi uma escolha
deliberada, não um descuido.

## Segurança

Falha de segurança **não** vai em issue pública. O procedimento está no
[`SECURITY.md`](./SECURITY.md).
