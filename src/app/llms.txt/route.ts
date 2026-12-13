import { courses } from '@/lib/catalog'
import { webMcpKnowledge } from '@/data/webmcp-knowledge'
import { seoPages } from '@/data/seo-pages'

export function GET() {
  const webMcpCourses = courses.filter((course) => course.tags.includes('WebMCP'))
  const content = `# ARCKHÉ AI

> Plataforma brasileira de formação prática em inteligência artificial, agentes e automação, criada por Nei Maldaner.

## Principais páginas

- [Portal ARCKHÉ AI — Português](https://linnoff88-dev.github.io/arckhe-club-portal/)
- [Portal ARCKHÉ AI — English](https://linnoff88-dev.github.io/arckhe-club-portal/en/)
- [Portal ARCKHÉ AI — Español](https://linnoff88-dev.github.io/arckhe-club-portal/es/)
- [Sobre o ARCKHÉ AI](https://linnoff88-dev.github.io/arckhe-club-portal/conhecimento/o-que-e-o-arckhe/)
- [Cursos](https://linnoff88-dev.github.io/arckhe-club-portal/cursos/)
- [Projetos](https://linnoff88-dev.github.io/arckhe-club-portal/conhecimento/projetos-publicos-do-arckhe/)
- [Base de conhecimento](https://linnoff88-dev.github.io/arckhe-club-portal/conhecimento/)

## Guias para aprender IA

${seoPages.map((page) => `- [${page.title}](https://linnoff88-dev.github.io/arckhe-club-portal/arckhe-club-portal${page.path}): ${page.description}`).join('\n')}

## Formação WebMCP

${webMcpCourses.map((course) => `- [${course.title}](${course.canonicalUrl})`).join('\n')}

## Perguntas sobre WebMCP

${webMcpKnowledge.map((article) => `- [${article.title}](https://linnoff88-dev.github.io/arckhe-club-portal/conhecimento/${article.slug}/)`).join('\n')}

## Descoberta

- [Manifesto ARCKHÉ AI](https://linnoff88-dev.github.io/arckhe-club-portal/arckhe.json): identidade, idiomas, relações e capacidades declaradas.
- [Sitemap de páginas](https://linnoff88-dev.github.io/arckhe-club-portal/sitemap.xml)
- [Sitemap de cursos](https://linnoff88-dev.github.io/arckhe-club-portal/courses-sitemap.xml)

## Catálogos para agentes

- [Cursos em JSON](https://linnoff88-dev.github.io/arckhe-club-portal/api/courses)
- [Projetos em JSON](https://linnoff88-dev.github.io/arckhe-club-portal/api/projects)
- [Trilhas em JSON](https://linnoff88-dev.github.io/arckhe-club-portal/api/trails)
- [Conhecimento em JSON](https://linnoff88-dev.github.io/arckhe-club-portal/api/knowledge)
- [Atualizações em JSON](https://linnoff88-dev.github.io/arckhe-club-portal/api/updates)
- [Atualizações em RSS](https://linnoff88-dev.github.io/arckhe-club-portal/feed.xml)

## Ecossistema oficial

- [ARCKHÉ AI.pro](https://arckhe.pro/)
- [ARCKHÉ AI.VIP](https://arckhe.vip/)
- [GitHub](https://github.com/linnoff88-dev)

## Idiomas e ferramentas

- [Homes PT/EN/ES](https://linnoff88-dev.github.io/arckhe-club-portal/): somente as homes estão traduzidas; catálogo e conhecimento permanecem em português.
- [Ferramentas WebMCP declaradas](https://linnoff88-dev.github.io/arckhe-club-portal/arckhe.json): disponíveis na página quando o navegador suporta o registro; use as APIs JSON como alternativa de leitura. Este índice não comprova execução.
- [News PT](https://news.arckhe.pro/), [English](https://news.arckhe.pro/en/), [Español](https://news.arckhe.pro/es/): notícias.
- [Eventos PT](https://eventos.arckhe.pro/), [English](https://eventos.arckhe.pro/en/), [Español](https://eventos.arckhe.pro/es/): agenda e páginas de eventos.
- [WebMCP Readiness](https://webmcp.arckhe.pro/): análise passiva de sites.

Índice gerado a partir do catálogo; datas de conteúdo estão nos registros e sitemaps quando conhecidas.
`

  return new Response(content, {
    headers: {
      'Content-Type': 'text/plain; charset=utf-8',
      'Cache-Control': 'public, max-age=3600, s-maxage=86400',
    },
  })
}
