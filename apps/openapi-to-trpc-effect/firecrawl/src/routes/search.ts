import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema } from 'effect'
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

const t = initTRPC.create()

export const searchRouter = t.router({
  postSearch: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          query: Schema.String.check(
            Schema.makeFilter((input) => [...input].length <= 500, {
              expected: 'a string of at most 500 characters',
            }),
          ).annotate({ description: 'The search query' }),
          limit: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(100),
          )
            .pipe(Schema.withDecodingDefault(Effect.succeed(10)))
            .annotate({
              description:
                'Maximum number of results to return (per source type when using multiple sources)',
            }),
          sources: Schema.optionalKey(
            Schema.Array(
              Schema.Union([
                Schema.Struct({
                  type: Schema.Literal('web'),
                  tbs: Schema.optionalKey(
                    Schema.String.annotate({
                      description:
                        'Time-based search parameter. Supports predefined time ranges (`qdr:h`, `qdr:d`, `qdr:w`, `qdr:m`, `qdr:y`), custom date ranges (`cdr:1,cd_min:MM/DD/YYYY,cd_max:MM/DD/YYYY`), and sort by date (`sbd:1`). Values can be combined, e.g. `sbd:1,qdr:w`.',
                    }),
                  ),
                  location: Schema.optionalKey(
                    Schema.String.annotate({
                      description: 'Location parameter for search results',
                    }),
                  ),
                }),
                Schema.Struct({ type: Schema.Literal('images') }),
                Schema.Struct({ type: Schema.Literal('news') }),
                Schema.StructWithRest(Schema.Struct({ type: Schema.Literal('alexandria') }), [
                  Schema.Record(Schema.String, Schema.Unknown),
                ]).check(
                  Schema.makeFilter((input) =>
                    Object.keys(input).every((key) => ['type'].includes(key)),
                  ),
                ),
              ]),
            ).annotate({
              description:
                'Sources to search. Will determine the arrays available in the response. Defaults to [\'web\']. The plain string form (e.g. `["web", "alexandria"]`) is also accepted. The `alexandria` source returns tool contracts discovered from the Alexandria catalogue in `data.tools` instead of search results; it is free and is never counted in `creditsUsed`. Requires the team\'s Alexandria access to be enabled (403 otherwise).',
            }),
          ),
          domainTools: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'Include tool contracts whose provider matches the domains of the returned web results. Defaults to on when `alexandria` is among the sources; set `false` to disable, or `true` alone to add domain-matched tools beside ordinary web results. Free.',
            }),
          ),
          toolDetail: Schema.Literals(['compact', 'summary', 'full'])
            .pipe(Schema.withDecodingDefault(Effect.succeed('compact')))
            .annotate({
              description:
                'How much of each tool contract to return in `data.tools`. `compact` returns only `provider`, `capability`, and `description`. `summary` returns the full tool entry without `options` and `response`. `full` also returns `options`, `response`, and `examples`.',
            }),
          categories: Schema.optionalKey(
            Schema.Array(
              Schema.Union([
                Schema.Struct({ type: Schema.Literal('developer') }),
                Schema.Struct({ type: Schema.Literal('gov') }),
                Schema.Struct({ type: Schema.Literal('research') }),
                Schema.Struct({ type: Schema.Literal('pdf') }),
              ]),
            ).annotate({
              description:
                'Categories to filter results by. Defaults to [], which means results will not be filtered by any categories.',
            }),
          ),
          includeDomains: Schema.optionalKey(
            Schema.Array(
              Schema.String.check(
                Schema.isPattern(
                  /^(?=.{1,253}\.?$)[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?(?:\.[a-zA-Z0-9](?:[-0-9a-zA-Z]{0,61}[0-9a-zA-Z])?)*\.?$/,
                ),
              ),
            ).annotate({
              description:
                'Restricts search results to the specified domains. Domains should be hostnames only, without protocol or path. Cannot be used with excludeDomains.',
            }),
          ),
          excludeDomains: Schema.optionalKey(
            Schema.Array(
              Schema.String.check(
                Schema.isPattern(
                  /^(?=.{1,253}\.?$)[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?(?:\.[a-zA-Z0-9](?:[-0-9a-zA-Z]{0,61}[0-9a-zA-Z])?)*\.?$/,
                ),
              ),
            ).annotate({
              description:
                'Excludes search results from the specified domains. Domains should be hostnames only, without protocol or path. Cannot be used with includeDomains.',
            }),
          ),
          tbs: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Time-based search parameter. Supports predefined time ranges (`qdr:h`, `qdr:d`, `qdr:w`, `qdr:m`, `qdr:y`), custom date ranges (`cdr:1,cd_min:MM/DD/YYYY,cd_max:MM/DD/YYYY`), and sort by date (`sbd:1`). Values can be combined, e.g. `sbd:1,qdr:w`.',
            }),
          ),
          location: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Location parameter for search results (e.g. `San Francisco,California,United States`). For best results, set both this and the `country` parameter.',
            }),
          ),
          country: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('US'))).annotate({
            description:
              'ISO country code for geo-targeting search results (e.g. `US`). For best results, set both this and the `location` parameter.',
          }),
          safe: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'When `true`, filters explicit content from search results (SafeSearch). Omit to keep the default behavior, which does not apply the filter.',
            }),
          ),
          timeout: Schema.Number.check(Schema.isInt())
            .pipe(Schema.withDecodingDefault(Effect.succeed(60000)))
            .annotate({ description: 'Timeout in milliseconds' }),
          ignoreInvalidURLs: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ).annotate({
            description:
              'Excludes URLs from the search results that are invalid for other Firecrawl endpoints. This helps reduce errors if you are piping data from search into other Firecrawl API endpoints.',
          }),
          highlights: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(true)),
          ).annotate({
            description:
              'Generate query-relevant highlights for search results. Set to false to return provider descriptions or snippets without highlighting.',
          }),
          enterprise: Schema.optionalKey(
            Schema.Array(Schema.Literals(['anon', 'zdr'])).annotate({
              description:
                'Enterprise search options for Zero Data Retention (ZDR). Use `["zdr"]` for end-to-end ZDR (10 credits / 10 results) or `["anon"]` for anonymized ZDR (2 credits / 10 results). Must be enabled for your team.',
            }),
          ),
          scrapeOptions: ScrapeOptionsSchema.pipe(
            Schema.withDecodingDefault(Effect.succeed({})),
          ).annotate({ description: 'Options for scraping search results' }),
          threatProtection: Schema.optionalKey(ThreatProtectionOverrideSchema),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          success: Schema.optionalKey(Schema.Boolean),
          data: Schema.optionalKey(
            Schema.Struct({
              web: Schema.optionalKey(
                Schema.Array(
                  Schema.Struct({
                    title: Schema.optionalKey(
                      Schema.String.annotate({ description: 'Title from search result' }),
                    ),
                    description: Schema.optionalKey(
                      Schema.String.annotate({ description: 'Description from search result' }),
                    ),
                    url: Schema.optionalKey(
                      Schema.String.annotate({ description: 'URL of the search result' }),
                    ),
                    markdown: Schema.optionalKey(
                      Schema.NullOr(Schema.String).annotate({
                        description: 'Markdown content if scraping was requested',
                      }),
                    ),
                    html: Schema.optionalKey(
                      Schema.NullOr(Schema.String).annotate({
                        description: 'HTML content if requested in formats',
                      }),
                    ),
                    rawHtml: Schema.optionalKey(
                      Schema.NullOr(Schema.String).annotate({
                        description: 'Raw HTML content if requested in formats',
                      }),
                    ),
                    links: Schema.optionalKey(
                      Schema.Array(Schema.String).annotate({
                        description: 'Links found if requested in formats',
                      }),
                    ),
                    screenshot: Schema.optionalKey(
                      Schema.NullOr(Schema.String).annotate({
                        description:
                          'Screenshot URL if requested in formats. Screenshots expire after 24 hours and can no longer be downloaded.',
                      }),
                    ),
                    audio: Schema.optionalKey(
                      Schema.NullOr(Schema.String).annotate({
                        description:
                          'Signed URL to the extracted MP3 audio file if `audio` is in `formats`. The signed URL expires after 1 hour.',
                      }),
                    ),
                    video: Schema.optionalKey(
                      Schema.NullOr(Schema.String).annotate({
                        description:
                          'Signed URL to the extracted video file if `video` is in `formats`. The signed URL expires after 1 hour.',
                      }),
                    ),
                    metadata: Schema.optionalKey(
                      Schema.Struct({
                        title: Schema.optionalKey(Schema.String),
                        description: Schema.optionalKey(Schema.String),
                        sourceURL: Schema.optionalKey(
                          Schema.String.annotate({
                            description:
                              "The original URL that was requested. May differ from the page's final URL if redirects occurred.",
                          }),
                        ),
                        url: Schema.optionalKey(
                          Schema.String.annotate({
                            description:
                              'The final URL of the page after all redirects have been followed.',
                          }),
                        ),
                        statusCode: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                        numPages: Schema.optionalKey(
                          Schema.Number.check(Schema.isInt()).annotate({
                            description:
                              'For PDF inputs, the number of pages parsed (capped by the parsers maxPages option).',
                          }),
                        ),
                        totalPages: Schema.optionalKey(
                          Schema.Number.check(Schema.isInt()).annotate({
                            description:
                              "For PDF inputs, the document's true page count before any maxPages capping. Omitted when it cannot be determined; a totalPages greater than numPages indicates the result was truncated.",
                          }),
                        ),
                        error: Schema.optionalKey(Schema.NullOr(Schema.String)),
                      }),
                    ),
                  }),
                ),
              ),
              images: Schema.optionalKey(
                Schema.Array(
                  Schema.Struct({
                    title: Schema.optionalKey(
                      Schema.String.annotate({ description: 'Title from search result' }),
                    ),
                    imageUrl: Schema.optionalKey(
                      Schema.String.annotate({ description: 'URL of the image' }),
                    ),
                    imageWidth: Schema.optionalKey(
                      Schema.Number.check(Schema.isInt()).annotate({
                        description: 'Width of the image',
                      }),
                    ),
                    imageHeight: Schema.optionalKey(
                      Schema.Number.check(Schema.isInt()).annotate({
                        description: 'Height of the image',
                      }),
                    ),
                    url: Schema.optionalKey(
                      Schema.String.annotate({ description: 'URL of the search result' }),
                    ),
                    position: Schema.optionalKey(
                      Schema.Number.check(Schema.isInt()).annotate({
                        description: 'Position of the search result',
                      }),
                    ),
                  }),
                ),
              ),
              news: Schema.optionalKey(
                Schema.Array(
                  Schema.Struct({
                    title: Schema.optionalKey(
                      Schema.String.annotate({ description: 'Title of the article' }),
                    ),
                    snippet: Schema.optionalKey(
                      Schema.String.annotate({ description: 'Snippet from the article' }),
                    ),
                    url: Schema.optionalKey(
                      Schema.String.annotate({ description: 'URL of the article' }),
                    ),
                    date: Schema.optionalKey(
                      Schema.String.annotate({ description: 'Date of the article' }),
                    ),
                    imageUrl: Schema.optionalKey(
                      Schema.String.annotate({ description: 'Image URL of the article' }),
                    ),
                    position: Schema.optionalKey(
                      Schema.Number.check(Schema.isInt()).annotate({
                        description: 'Position of the article',
                      }),
                    ),
                    markdown: Schema.optionalKey(
                      Schema.NullOr(Schema.String).annotate({
                        description: 'Markdown content if scraping was requested',
                      }),
                    ),
                    html: Schema.optionalKey(
                      Schema.NullOr(Schema.String).annotate({
                        description: 'HTML content if requested in formats',
                      }),
                    ),
                    rawHtml: Schema.optionalKey(
                      Schema.NullOr(Schema.String).annotate({
                        description: 'Raw HTML content if requested in formats',
                      }),
                    ),
                    links: Schema.optionalKey(
                      Schema.Array(Schema.String).annotate({
                        description: 'Links found if requested in formats',
                      }),
                    ),
                    screenshot: Schema.optionalKey(
                      Schema.NullOr(Schema.String).annotate({
                        description:
                          'Screenshot URL if requested in formats. Screenshots expire after 24 hours and can no longer be downloaded.',
                      }),
                    ),
                    audio: Schema.optionalKey(
                      Schema.NullOr(Schema.String).annotate({
                        description:
                          'Signed URL to the extracted MP3 audio file if `audio` is in `formats`. The signed URL expires after 1 hour.',
                      }),
                    ),
                    video: Schema.optionalKey(
                      Schema.NullOr(Schema.String).annotate({
                        description:
                          'Signed URL to the extracted video file if `video` is in `formats`. The signed URL expires after 1 hour.',
                      }),
                    ),
                    metadata: Schema.optionalKey(
                      Schema.Struct({
                        title: Schema.optionalKey(Schema.String),
                        description: Schema.optionalKey(Schema.String),
                        sourceURL: Schema.optionalKey(
                          Schema.String.annotate({
                            description:
                              "The original URL that was requested. May differ from the page's final URL if redirects occurred.",
                          }),
                        ),
                        url: Schema.optionalKey(
                          Schema.String.annotate({
                            description:
                              'The final URL of the page after all redirects have been followed.',
                          }),
                        ),
                        statusCode: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                        numPages: Schema.optionalKey(
                          Schema.Number.check(Schema.isInt()).annotate({
                            description:
                              'For PDF inputs, the number of pages parsed (capped by the parsers maxPages option).',
                          }),
                        ),
                        totalPages: Schema.optionalKey(
                          Schema.Number.check(Schema.isInt()).annotate({
                            description:
                              "For PDF inputs, the document's true page count before any maxPages capping. Omitted when it cannot be determined; a totalPages greater than numPages indicates the result was truncated.",
                          }),
                        ),
                        error: Schema.optionalKey(Schema.NullOr(Schema.String)),
                      }),
                    ),
                  }),
                ),
              ),
              tools: Schema.optionalKey(
                Schema.Array(DiscoveredToolSchema).annotate({
                  description:
                    'Tool contracts discovered from the Alexandria catalogue. Present when `alexandria` is among the sources or when `domainTools` was requested; up to `limit` results per discovery source (semantic matches from the `alexandria` source, domain matches from `domainTools`).',
                }),
              ),
            }).annotate({
              description:
                'The search results. The arrays available will depend on the sources you specified in the request. By default, the `web` array will be returned.',
            }),
          ),
          warning: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description:
                'Warning message if any issues occurred. Includes `Some tool discovery results are unavailable.` when Alexandria or domain tool discovery partially failed.',
            }),
          ),
          id: Schema.optionalKey(
            Schema.String.annotate({ description: 'The ID of the search job' }),
          ),
          creditsUsed: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description: 'The number of credits used for the search',
            }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSearchJobIdFeedback: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          jobId: Schema.String.check(Schema.isUUID()),
          rating: Schema.Literals(['good', 'partial', 'bad']),
          valuableSources: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                url: Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
                reason: Schema.optionalKey(
                  Schema.String.check(
                    Schema.makeFilter((input) => [...input].length <= 1000, {
                      expected: 'a string of at most 1000 characters',
                    }),
                  ),
                ),
              }),
            ).check(Schema.isMaxLength(50)),
          ),
          missingContent: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                topic: Schema.String.check(
                  Schema.makeFilter((input) => [...input].length >= 1, {
                    expected: 'a string of at least 1 character',
                  }),
                  Schema.makeFilter((input) => [...input].length <= 200, {
                    expected: 'a string of at most 200 characters',
                  }),
                ),
                description: Schema.optionalKey(
                  Schema.String.check(
                    Schema.makeFilter((input) => [...input].length <= 2000, {
                      expected: 'a string of at most 2000 characters',
                    }),
                  ),
                ),
              }),
            ).check(Schema.isMaxLength(20)),
          ),
          querySuggestions: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 2000, {
                expected: 'a string of at most 2000 characters',
              }),
            ),
          ),
          origin: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('api'))),
          integration: Schema.optionalKey(Schema.NullOr(Schema.String)),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(FeedbackResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSearchResearchPapers: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          query: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
          ),
          k: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(500),
          ).pipe(Schema.withDecodingDefault(Effect.succeed(40))),
          authors: Schema.optionalKey(Schema.String),
          categories: Schema.optionalKey(Schema.String),
          from: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ),
          ),
          to: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ResearchSearchPapersResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSearchResearchPapersId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          query: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
            ),
          ),
          k: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(50),
          ).pipe(Schema.withDecodingDefault(Effect.succeed(4))),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Union([ResearchPaperMetadataResponseSchema, ResearchReadPaperResponseSchema]),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSearchResearchPapersIdSimilar: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          intent: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
          ),
          mode: Schema.Literals(['similar', 'citers', 'references']).pipe(
            Schema.withDecodingDefault(Effect.succeed('similar')),
          ),
          k: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(500),
          ).pipe(Schema.withDecodingDefault(Effect.succeed(40))),
          rerank: Schema.optionalKey(Schema.Boolean),
          anchor: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ResearchSimilarPapersResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSearchDeveloper: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          query: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
          ),
          k: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(100),
          ).pipe(Schema.withDecodingDefault(Effect.succeed(10))),
          types: Schema.optionalKey(
            Schema.Array(Schema.Literals(['doc', 'issue', 'pull_request', 'readme'])),
          ),
          repos: Schema.optionalKey(Schema.Array(Schema.String)),
          sources: Schema.optionalKey(
            Schema.Array(
              Schema.String.check(
                Schema.makeFilter((input) => [...input].length >= 1, {
                  expected: 'a string of at least 1 character',
                }),
                Schema.makeFilter((input) => [...input].length <= 512, {
                  expected: 'a string of at most 512 characters',
                }),
              ),
            ).check(Schema.isMaxLength(20)),
          ),
          skills: Schema.optionalKey(Schema.Literal('only')),
          passages: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(5),
          ).pipe(Schema.withDecodingDefault(Effect.succeed(1))),
          language: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['Rust'] })),
          topic: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['async'] })),
          license: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['MIT'] })),
          min_stars: Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
          ),
          max_stars: Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
          ),
          archived: Schema.optionalKey(Schema.Boolean),
          fork: Schema.optionalKey(Schema.Boolean),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(DeveloperSearchResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSearchDeveloper: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          query: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
          ),
          k: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(100),
          ).pipe(Schema.withDecodingDefault(Effect.succeed(10))),
          types: Schema.optionalKey(
            Schema.Array(Schema.Literals(['doc', 'issue', 'pull_request', 'readme'])),
          ),
          repos: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description:
                'Repository slugs to scope the repository half of the index to. Applies to the `issue`, `pull_request`, and `readme` types only. Sent together with `sources`, the two halves are combined rather than intersected. Returns 400 when no repository type is in `types`, reporting that `repos` cannot match any requested type and that you should add repository types or drop `repos`.',
            }),
          ),
          sources: Schema.optionalKey(
            Schema.Array(
              Schema.String.check(
                Schema.makeFilter((input) => [...input].length >= 1, {
                  expected: 'a string of at least 1 character',
                }),
                Schema.makeFilter((input) => [...input].length <= 512, {
                  expected: 'a string of at most 512 characters',
                }),
              ),
            )
              .check(Schema.isMaxLength(20))
              .annotate({
                description:
                  'Documentation source ids to scope the documentation half to, at most 20. Applies to the `doc` type only. Not a fixed enum: ids reflect the documentation sites in the index and the set grows over time. Returns 400 with `sources cannot match any requested type; add doc or drop sources` when `doc` is not in `types`.',
              }),
          ),
          skills: Schema.optionalKey(
            Schema.Literal('only').annotate({
              description: 'Set to `only` to limit the search to indexed agent-skill files.',
            }),
          ),
          passages: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(5),
          ).pipe(Schema.withDecodingDefault(Effect.succeed(1))),
          language: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Repository primary language, such as `Rust`. Applies to repository results only; sending it with no `sources` scope returns no `doc` results. See [how the repository filters scope a search](/api-reference/endpoint/developer-search#how-the-repository-filters-scope-a-search).',
              jsonSchemaExamples: ['Rust'],
            }),
          ),
          topic: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Repository topic, such as `async`. Applies to repository results only; sending it with no `sources` scope returns no `doc` results.',
              jsonSchemaExamples: ['async'],
            }),
          ),
          license: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Repository license, such as `MIT`. Applies to repository results only; sending it with no `sources` scope returns no `doc` results.',
              jsonSchemaExamples: ['MIT'],
            }),
          ),
          min_stars: Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)).annotate({
              description:
                'Lower bound on repository stars. Applies to repository results only; sending it with no `sources` scope returns no `doc` results.',
            }),
          ),
          max_stars: Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)).annotate({
              description:
                'Upper bound on repository stars. Applies to repository results only; sending it with no `sources` scope returns no `doc` results.',
            }),
          ),
          archived: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'Include or exclude archived repositories. Applies to repository results only; sending it with no `sources` scope returns no `doc` results.',
            }),
          ),
          fork: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'Include or exclude forks. Applies to repository results only; sending it with no `sources` scope returns no `doc` results.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(DeveloperSearchResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSearchGov: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          query: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
          ),
          k: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(100),
          ).pipe(Schema.withDecodingDefault(Effect.succeed(10))),
          jurisdiction: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^us(-[a-zA-Z]{2})?$/)),
          ),
          court: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
            ),
          ),
          courtType: Schema.optionalKey(
            Schema.Literals([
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
            ]),
          ),
          cites: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
            ),
          ),
          domain: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
            ),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(GovSearchResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSearchGov: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.StructWithRest(
          Schema.Struct({
            query: Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
            ).annotate({ description: 'Natural-language question or search phrase.' }),
            k: Schema.Number.check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(100),
            )
              .pipe(Schema.withDecodingDefault(Effect.succeed(10)))
              .annotate({ description: 'Number of results to return.' }),
            jurisdiction: Schema.optionalKey(
              Schema.String.check(Schema.isPattern(/^us(-[a-zA-Z]{2})?$/)).annotate({
                description:
                  'Keep only pages of one jurisdiction: `us` for federal, or `us-` plus a two-letter state or territory code, such as `us-ca` or `us-dc`.',
              }),
            ),
            court: Schema.optionalKey(
              Schema.String.check(
                Schema.makeFilter((input) => [...input].length >= 1, {
                  expected: 'a string of at least 1 character',
                }),
              ).annotate({
                description:
                  'Keep only pages labeled for one court, by CourtListener court id, such as `scotus`, `ca9` or `nysd`.',
              }),
            ),
            courtType: Schema.optionalKey(
              Schema.Literals([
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
              ]).annotate({
                description:
                  'Keep only pages from one type of court: `federal-supreme`, `federal-appellate`, `federal-district`, `federal-bankruptcy`, `federal-special`, `military`, `state-supreme`, `state-appellate`, `state-trial`, `state-special`, `state-attorney-general`.',
              }),
            ),
            cites: Schema.optionalKey(
              Schema.String.check(
                Schema.makeFilter((input) => [...input].length >= 1, {
                  expected: 'a string of at least 1 character',
                }),
              ).annotate({
                description:
                  'Keep only pages that cite one law or case, as a printed citation such as `42 U.S.C. § 1983` or `5 U.S. 137`, or a citation id such as `us:usc:42:1983`.',
              }),
            ),
            domain: Schema.optionalKey(
              Schema.String.check(
                Schema.makeFilter((input) => [...input].length >= 1, {
                  expected: 'a string of at least 1 character',
                }),
              ).annotate({ description: 'Keep only pages from one site, such as `irs.gov`.' }),
            ),
          }),
          [Schema.Record(Schema.String, Schema.Unknown)],
        ).check(
          Schema.makeFilter((input) =>
            Object.keys(input).every((key) =>
              ['query', 'k', 'jurisdiction', 'court', 'courtType', 'cites', 'domain'].includes(key),
            ),
          ),
        ),
      ),
    )
    .output(Schema.toStandardSchemaV1(GovSearchResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
