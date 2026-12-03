import { os } from '@orpc/server'
import * as z from 'zod'
import {
  DeveloperSearchResponseSchema,
  DiscoveredToolSchema,
  FeedbackResponseSchema,
  GovSearchResponseSchema,
  ResearchPaperMetadataResponseSchema,
  ResearchReadPaperResponseSchema,
  ResearchSearchPapersResponseSchema,
  ResearchSimilarPapersResponseSchema,
  ScrapeOptionsSchema,
  ThreatProtectionOverrideSchema,
} from '../components'

export const postSearch = os
  .route({
    method: 'POST',
    path: '/search',
    tags: ['Search'],
    summary: 'Search and optionally scrape search results',
    successDescription: 'Successful response',
  })
  .input(
    z.object({
      query: z.string().max(500).meta({ description: 'The search query' }),
      limit: z
        .int()
        .min(1)
        .max(100)
        .default(10)
        .meta({
          description:
            'Maximum number of results to return (per source type when using multiple sources)',
        })
        .exactOptional(),
      sources: z
        .array(
          z.xor([
            z.object({
              type: z.literal('web'),
              tbs: z
                .string()
                .meta({
                  description:
                    'Time-based search parameter. Supports predefined time ranges (`qdr:h`, `qdr:d`, `qdr:w`, `qdr:m`, `qdr:y`), custom date ranges (`cdr:1,cd_min:MM/DD/YYYY,cd_max:MM/DD/YYYY`), and sort by date (`sbd:1`). Values can be combined, e.g. `sbd:1,qdr:w`.',
                })
                .exactOptional(),
              location: z
                .string()
                .meta({ description: 'Location parameter for search results' })
                .exactOptional(),
            }),
            z.object({ type: z.literal('images') }),
            z.object({ type: z.literal('news') }),
            z.strictObject({ type: z.literal('alexandria') }),
          ]),
        )
        .meta({
          description:
            'Sources to search. Will determine the arrays available in the response. Defaults to [\'web\']. The plain string form (e.g. `["web", "alexandria"]`) is also accepted. The `alexandria` source returns tool contracts discovered from the Alexandria catalogue in `data.tools` instead of search results; it is free and is never counted in `creditsUsed`. Requires the team\'s Alexandria access to be enabled (403 otherwise).',
        })
        .exactOptional(),
      domainTools: z
        .boolean()
        .meta({
          description:
            'Include tool contracts whose provider matches the domains of the returned web results. Defaults to on when `alexandria` is among the sources; set `false` to disable, or `true` alone to add domain-matched tools beside ordinary web results. Free.',
        })
        .exactOptional(),
      toolDetail: z
        .enum(['compact', 'summary', 'full'])
        .default('compact')
        .meta({
          description:
            'How much of each tool contract to return in `data.tools`. `compact` returns only `provider`, `capability`, and `description`. `summary` returns the full tool entry without `options` and `response`. `full` also returns `options`, `response`, and `examples`.',
        })
        .exactOptional(),
      categories: z
        .array(
          z.xor([
            z.object({ type: z.literal('developer') }),
            z.object({ type: z.literal('gov') }),
            z.object({ type: z.literal('research') }),
            z.object({ type: z.literal('pdf') }),
          ]),
        )
        .meta({
          description:
            'Categories to filter results by. Defaults to [], which means results will not be filtered by any categories.',
        })
        .exactOptional(),
      includeDomains: z
        .array(z.hostname())
        .meta({
          description:
            'Restricts search results to the specified domains. Domains should be hostnames only, without protocol or path. Cannot be used with excludeDomains.',
        })
        .exactOptional(),
      excludeDomains: z
        .array(z.hostname())
        .meta({
          description:
            'Excludes search results from the specified domains. Domains should be hostnames only, without protocol or path. Cannot be used with includeDomains.',
        })
        .exactOptional(),
      tbs: z
        .string()
        .meta({
          description:
            'Time-based search parameter. Supports predefined time ranges (`qdr:h`, `qdr:d`, `qdr:w`, `qdr:m`, `qdr:y`), custom date ranges (`cdr:1,cd_min:MM/DD/YYYY,cd_max:MM/DD/YYYY`), and sort by date (`sbd:1`). Values can be combined, e.g. `sbd:1,qdr:w`.',
        })
        .exactOptional(),
      location: z
        .string()
        .meta({
          description:
            'Location parameter for search results (e.g. `San Francisco,California,United States`). For best results, set both this and the `country` parameter.',
        })
        .exactOptional(),
      country: z
        .string()
        .default('US')
        .meta({
          description:
            'ISO country code for geo-targeting search results (e.g. `US`). For best results, set both this and the `location` parameter.',
        })
        .exactOptional(),
      safe: z
        .boolean()
        .meta({
          description:
            'When `true`, filters explicit content from search results (SafeSearch). Omit to keep the default behavior, which does not apply the filter.',
        })
        .exactOptional(),
      timeout: z
        .int()
        .default(60000)
        .meta({ description: 'Timeout in milliseconds' })
        .exactOptional(),
      ignoreInvalidURLs: z
        .boolean()
        .default(false)
        .meta({
          description:
            'Excludes URLs from the search results that are invalid for other Firecrawl endpoints. This helps reduce errors if you are piping data from search into other Firecrawl API endpoints.',
        })
        .exactOptional(),
      highlights: z
        .boolean()
        .default(true)
        .meta({
          description:
            'Generate query-relevant highlights for search results. Set to false to return provider descriptions or snippets without highlighting.',
        })
        .exactOptional(),
      enterprise: z
        .array(z.enum(['anon', 'zdr']))
        .meta({
          description:
            'Enterprise search options for Zero Data Retention (ZDR). Use `["zdr"]` for end-to-end ZDR (10 credits / 10 results) or `["anon"]` for anonymized ZDR (2 credits / 10 results). Must be enabled for your team.',
        })
        .exactOptional(),
      scrapeOptions: ScrapeOptionsSchema.default({})
        .meta({ description: 'Options for scraping search results' })
        .exactOptional(),
      threatProtection: ThreatProtectionOverrideSchema.exactOptional(),
    }),
  )
  .output(
    z.object({
      success: z.boolean().exactOptional(),
      data: z
        .object({
          web: z
            .array(
              z.object({
                title: z.string().meta({ description: 'Title from search result' }).exactOptional(),
                description: z
                  .string()
                  .meta({ description: 'Description from search result' })
                  .exactOptional(),
                url: z.string().meta({ description: 'URL of the search result' }).exactOptional(),
                markdown: z
                  .string()
                  .nullable()
                  .meta({ description: 'Markdown content if scraping was requested' })
                  .exactOptional(),
                html: z
                  .string()
                  .nullable()
                  .meta({ description: 'HTML content if requested in formats' })
                  .exactOptional(),
                rawHtml: z
                  .string()
                  .nullable()
                  .meta({ description: 'Raw HTML content if requested in formats' })
                  .exactOptional(),
                links: z
                  .array(z.string())
                  .meta({ description: 'Links found if requested in formats' })
                  .exactOptional(),
                screenshot: z
                  .string()
                  .nullable()
                  .meta({
                    description:
                      'Screenshot URL if requested in formats. Screenshots expire after 24 hours and can no longer be downloaded.',
                  })
                  .exactOptional(),
                audio: z
                  .string()
                  .nullable()
                  .meta({
                    description:
                      'Signed URL to the extracted MP3 audio file if `audio` is in `formats`. The signed URL expires after 1 hour.',
                  })
                  .exactOptional(),
                video: z
                  .string()
                  .nullable()
                  .meta({
                    description:
                      'Signed URL to the extracted video file if `video` is in `formats`. The signed URL expires after 1 hour.',
                  })
                  .exactOptional(),
                metadata: z
                  .object({
                    title: z.string().exactOptional(),
                    description: z.string().exactOptional(),
                    sourceURL: z
                      .string()
                      .meta({
                        description:
                          "The original URL that was requested. May differ from the page's final URL if redirects occurred.",
                      })
                      .exactOptional(),
                    url: z
                      .string()
                      .meta({
                        description:
                          'The final URL of the page after all redirects have been followed.',
                      })
                      .exactOptional(),
                    statusCode: z.int().exactOptional(),
                    numPages: z
                      .int()
                      .meta({
                        description:
                          'For PDF inputs, the number of pages parsed (capped by the parsers maxPages option).',
                      })
                      .exactOptional(),
                    totalPages: z
                      .int()
                      .meta({
                        description:
                          "For PDF inputs, the document's true page count before any maxPages capping. Omitted when it cannot be determined; a totalPages greater than numPages indicates the result was truncated.",
                      })
                      .exactOptional(),
                    error: z.string().nullable().exactOptional(),
                  })
                  .exactOptional(),
              }),
            )
            .exactOptional(),
          images: z
            .array(
              z.object({
                title: z.string().meta({ description: 'Title from search result' }).exactOptional(),
                imageUrl: z.string().meta({ description: 'URL of the image' }).exactOptional(),
                imageWidth: z.int().meta({ description: 'Width of the image' }).exactOptional(),
                imageHeight: z.int().meta({ description: 'Height of the image' }).exactOptional(),
                url: z.string().meta({ description: 'URL of the search result' }).exactOptional(),
                position: z
                  .int()
                  .meta({ description: 'Position of the search result' })
                  .exactOptional(),
              }),
            )
            .exactOptional(),
          news: z
            .array(
              z.object({
                title: z.string().meta({ description: 'Title of the article' }).exactOptional(),
                snippet: z
                  .string()
                  .meta({ description: 'Snippet from the article' })
                  .exactOptional(),
                url: z.string().meta({ description: 'URL of the article' }).exactOptional(),
                date: z.string().meta({ description: 'Date of the article' }).exactOptional(),
                imageUrl: z
                  .string()
                  .meta({ description: 'Image URL of the article' })
                  .exactOptional(),
                position: z.int().meta({ description: 'Position of the article' }).exactOptional(),
                markdown: z
                  .string()
                  .nullable()
                  .meta({ description: 'Markdown content if scraping was requested' })
                  .exactOptional(),
                html: z
                  .string()
                  .nullable()
                  .meta({ description: 'HTML content if requested in formats' })
                  .exactOptional(),
                rawHtml: z
                  .string()
                  .nullable()
                  .meta({ description: 'Raw HTML content if requested in formats' })
                  .exactOptional(),
                links: z
                  .array(z.string())
                  .meta({ description: 'Links found if requested in formats' })
                  .exactOptional(),
                screenshot: z
                  .string()
                  .nullable()
                  .meta({
                    description:
                      'Screenshot URL if requested in formats. Screenshots expire after 24 hours and can no longer be downloaded.',
                  })
                  .exactOptional(),
                audio: z
                  .string()
                  .nullable()
                  .meta({
                    description:
                      'Signed URL to the extracted MP3 audio file if `audio` is in `formats`. The signed URL expires after 1 hour.',
                  })
                  .exactOptional(),
                video: z
                  .string()
                  .nullable()
                  .meta({
                    description:
                      'Signed URL to the extracted video file if `video` is in `formats`. The signed URL expires after 1 hour.',
                  })
                  .exactOptional(),
                metadata: z
                  .object({
                    title: z.string().exactOptional(),
                    description: z.string().exactOptional(),
                    sourceURL: z
                      .string()
                      .meta({
                        description:
                          "The original URL that was requested. May differ from the page's final URL if redirects occurred.",
                      })
                      .exactOptional(),
                    url: z
                      .string()
                      .meta({
                        description:
                          'The final URL of the page after all redirects have been followed.',
                      })
                      .exactOptional(),
                    statusCode: z.int().exactOptional(),
                    numPages: z
                      .int()
                      .meta({
                        description:
                          'For PDF inputs, the number of pages parsed (capped by the parsers maxPages option).',
                      })
                      .exactOptional(),
                    totalPages: z
                      .int()
                      .meta({
                        description:
                          "For PDF inputs, the document's true page count before any maxPages capping. Omitted when it cannot be determined; a totalPages greater than numPages indicates the result was truncated.",
                      })
                      .exactOptional(),
                    error: z.string().nullable().exactOptional(),
                  })
                  .exactOptional(),
              }),
            )
            .exactOptional(),
          tools: z
            .array(DiscoveredToolSchema)
            .meta({
              description:
                'Tool contracts discovered from the Alexandria catalogue. Present when `alexandria` is among the sources or when `domainTools` was requested; up to `limit` results per discovery source (semantic matches from the `alexandria` source, domain matches from `domainTools`).',
            })
            .exactOptional(),
        })
        .meta({
          description:
            'The search results. The arrays available will depend on the sources you specified in the request. By default, the `web` array will be returned.',
        })
        .exactOptional(),
      warning: z
        .string()
        .nullable()
        .meta({
          description:
            'Warning message if any issues occurred. Includes `Some tool discovery results are unavailable.` when Alexandria or domain tool discovery partially failed.',
        })
        .exactOptional(),
      id: z.string().meta({ description: 'The ID of the search job' }).exactOptional(),
      creditsUsed: z
        .int()
        .meta({ description: 'The number of credits used for the search' })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postSearchJobIdFeedback = os
  .route({
    method: 'POST',
    path: '/search/{jobId}/feedback',
    tags: ['Search', 'Feedback'],
    summary: 'Submit feedback for a search job',
    successDescription: 'Feedback recorded',
  })
  .input(
    z.object({
      jobId: z.uuid(),
      rating: z.enum(['good', 'partial', 'bad']),
      valuableSources: z
        .array(z.object({ url: z.url(), reason: z.string().max(1000).exactOptional() }))
        .max(50)
        .exactOptional(),
      missingContent: z
        .array(
          z.object({
            topic: z.string().min(1).max(200),
            description: z.string().max(2000).exactOptional(),
          }),
        )
        .max(20)
        .exactOptional(),
      querySuggestions: z.string().max(2000).exactOptional(),
      origin: z.string().default('api').exactOptional(),
      integration: z.string().nullable().exactOptional(),
    }),
  )
  .output(FeedbackResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSearchResearchPapers = os
  .route({
    method: 'GET',
    path: '/search/research/papers',
    tags: ['Research'],
    summary: 'Search papers',
    successDescription: 'Ranked paper results.',
  })
  .input(
    z.object({
      query: z.string().min(1),
      k: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(500),
        )
        .default(40)
        .exactOptional(),
      authors: z.string().exactOptional(),
      categories: z.string().exactOptional(),
      from: z.iso.date().exactOptional(),
      to: z.iso.date().exactOptional(),
    }),
  )
  .output(ResearchSearchPapersResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSearchResearchPapersId = os
  .route({
    method: 'GET',
    path: '/search/research/papers/{id}',
    tags: ['Research'],
    summary: 'Inspect or read a paper',
    successDescription: 'Paper metadata or read-mode passages.',
  })
  .input(
    z.object({
      id: z.string(),
      query: z.string().min(1).exactOptional(),
      k: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(50),
        )
        .default(4)
        .exactOptional(),
    }),
  )
  .output(z.xor([ResearchPaperMetadataResponseSchema, ResearchReadPaperResponseSchema]))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSearchResearchPapersIdSimilar = os
  .route({
    method: 'GET',
    path: '/search/research/papers/{id}/similar',
    tags: ['Research'],
    summary: 'Find related papers',
    successDescription: 'Ranked related papers.',
  })
  .input(
    z.object({
      id: z.string(),
      intent: z.string().min(1),
      mode: z.enum(['similar', 'citers', 'references']).default('similar').exactOptional(),
      k: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(500),
        )
        .default(40)
        .exactOptional(),
      rerank: z.stringbool().exactOptional(),
      anchor: z.string().exactOptional(),
    }),
  )
  .output(ResearchSimilarPapersResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSearchDeveloper = os
  .route({
    method: 'GET',
    path: '/search/developer',
    tags: ['Developer'],
    summary: 'Search the developer index',
    successDescription: 'Ranked developer results with matched passages.',
  })
  .input(
    z.object({
      query: z.string().min(1),
      k: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(100),
        )
        .default(10)
        .exactOptional(),
      types: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.enum(['doc', 'issue', 'pull_request', 'readme'])),
        )
        .exactOptional(),
      repos: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()),
        )
        .exactOptional(),
      sources: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string().min(1).max(512)).max(20),
        )
        .exactOptional(),
      skills: z.literal('only').exactOptional(),
      passages: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(5),
        )
        .default(1)
        .exactOptional(),
      language: z
        .string()
        .meta({ examples: ['Rust'] })
        .exactOptional(),
      topic: z
        .string()
        .meta({ examples: ['async'] })
        .exactOptional(),
      license: z
        .string()
        .meta({ examples: ['MIT'] })
        .exactOptional(),
      min_stars: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(0),
        )
        .exactOptional(),
      max_stars: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(0),
        )
        .exactOptional(),
      archived: z.stringbool().exactOptional(),
      fork: z.stringbool().exactOptional(),
    }),
  )
  .output(DeveloperSearchResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postSearchDeveloper = os
  .route({
    method: 'POST',
    path: '/search/developer',
    tags: ['Developer'],
    summary: 'Search the developer index',
    successDescription: 'Ranked developer results with matched passages.',
  })
  .input(
    z.object({
      query: z.string().min(1),
      k: z.int().min(1).max(100).default(10).exactOptional(),
      types: z.array(z.enum(['doc', 'issue', 'pull_request', 'readme'])).exactOptional(),
      repos: z
        .array(z.string())
        .meta({
          description:
            'Repository slugs to scope the repository half of the index to. Applies to the `issue`, `pull_request`, and `readme` types only. Sent together with `sources`, the two halves are combined rather than intersected. Returns 400 when no repository type is in `types`, reporting that `repos` cannot match any requested type and that you should add repository types or drop `repos`.',
        })
        .exactOptional(),
      sources: z
        .array(z.string().min(1).max(512))
        .max(20)
        .meta({
          description:
            'Documentation source ids to scope the documentation half to, at most 20. Applies to the `doc` type only. Not a fixed enum: ids reflect the documentation sites in the index and the set grows over time. Returns 400 with `sources cannot match any requested type; add doc or drop sources` when `doc` is not in `types`.',
        })
        .exactOptional(),
      skills: z
        .literal('only')
        .meta({ description: 'Set to `only` to limit the search to indexed agent-skill files.' })
        .exactOptional(),
      passages: z.int().min(1).max(5).default(1).exactOptional(),
      language: z
        .string()
        .meta({
          description:
            'Repository primary language, such as `Rust`. Applies to repository results only; sending it with no `sources` scope returns no `doc` results. See [how the repository filters scope a search](/api-reference/endpoint/developer-search#how-the-repository-filters-scope-a-search).',
          examples: ['Rust'],
        })
        .exactOptional(),
      topic: z
        .string()
        .meta({
          description:
            'Repository topic, such as `async`. Applies to repository results only; sending it with no `sources` scope returns no `doc` results.',
          examples: ['async'],
        })
        .exactOptional(),
      license: z
        .string()
        .meta({
          description:
            'Repository license, such as `MIT`. Applies to repository results only; sending it with no `sources` scope returns no `doc` results.',
          examples: ['MIT'],
        })
        .exactOptional(),
      min_stars: z
        .int()
        .min(0)
        .meta({
          description:
            'Lower bound on repository stars. Applies to repository results only; sending it with no `sources` scope returns no `doc` results.',
        })
        .exactOptional(),
      max_stars: z
        .int()
        .min(0)
        .meta({
          description:
            'Upper bound on repository stars. Applies to repository results only; sending it with no `sources` scope returns no `doc` results.',
        })
        .exactOptional(),
      archived: z
        .boolean()
        .meta({
          description:
            'Include or exclude archived repositories. Applies to repository results only; sending it with no `sources` scope returns no `doc` results.',
        })
        .exactOptional(),
      fork: z
        .boolean()
        .meta({
          description:
            'Include or exclude forks. Applies to repository results only; sending it with no `sources` scope returns no `doc` results.',
        })
        .exactOptional(),
    }),
  )
  .output(DeveloperSearchResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSearchGov = os
  .route({
    method: 'GET',
    path: '/search/gov',
    tags: ['Government'],
    summary: 'Search the Government Index',
    successDescription: 'Ranked Government Index results in the `web` group.',
  })
  .input(
    z.object({
      query: z.string().min(1),
      k: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(100),
        )
        .default(10)
        .exactOptional(),
      jurisdiction: z
        .string()
        .regex(/^us(-[a-zA-Z]{2})?$/)
        .exactOptional(),
      court: z.string().min(1).exactOptional(),
      courtType: z
        .enum([
          'federal-supreme',
          'federal-appellate',
          'federal-district',
          'federal-bankruptcy',
          'federal-special',
          'military',
          'state-supreme',
          'state-appellate',
          'state-trial',
          'state-special',
          'state-attorney-general',
        ])
        .exactOptional(),
      cites: z.string().min(1).exactOptional(),
      domain: z.string().min(1).exactOptional(),
    }),
  )
  .output(GovSearchResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postSearchGov = os
  .route({
    method: 'POST',
    path: '/search/gov',
    tags: ['Government'],
    summary: 'Search the Government Index',
    successDescription: 'Ranked Government Index results in the `web` group.',
  })
  .input(
    z.strictObject({
      query: z.string().min(1).meta({ description: 'Natural-language question or search phrase.' }),
      k: z
        .int()
        .min(1)
        .max(100)
        .default(10)
        .meta({ description: 'Number of results to return.' })
        .exactOptional(),
      jurisdiction: z
        .string()
        .regex(/^us(-[a-zA-Z]{2})?$/)
        .meta({
          description:
            'Keep only pages of one jurisdiction: `us` for federal, or `us-` plus a two-letter state or territory code, such as `us-ca` or `us-dc`.',
        })
        .exactOptional(),
      court: z
        .string()
        .min(1)
        .meta({
          description:
            'Keep only pages labeled for one court, by CourtListener court id, such as `scotus`, `ca9` or `nysd`.',
        })
        .exactOptional(),
      courtType: z
        .enum([
          'federal-supreme',
          'federal-appellate',
          'federal-district',
          'federal-bankruptcy',
          'federal-special',
          'military',
          'state-supreme',
          'state-appellate',
          'state-trial',
          'state-special',
          'state-attorney-general',
        ])
        .meta({
          description:
            'Keep only pages from one type of court: `federal-supreme`, `federal-appellate`, `federal-district`, `federal-bankruptcy`, `federal-special`, `military`, `state-supreme`, `state-appellate`, `state-trial`, `state-special`, `state-attorney-general`.',
        })
        .exactOptional(),
      cites: z
        .string()
        .min(1)
        .meta({
          description:
            'Keep only pages that cite one law or case, as a printed citation such as `42 U.S.C. § 1983` or `5 U.S. 137`, or a citation id such as `us:usc:42:1983`.',
        })
        .exactOptional(),
      domain: z
        .string()
        .min(1)
        .meta({ description: 'Keep only pages from one site, such as `irs.gov`.' })
        .exactOptional(),
    }),
  )
  .output(GovSearchResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
