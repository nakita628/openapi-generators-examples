import { os } from '@orpc/server'
import * as v from 'valibot'
import {
  AnalysisDetailSchema,
  AnalysisSchema,
  CrawlDatamodelSchema,
  CrawlOrphanURLsSchema,
  CrawlStatisticsSchema,
  CrawlStatisticsTimeSchema,
  CsvExportStatusSchema,
  LinksPercentilesSchema,
  LinksTopDomainsSchema,
  PageRankLostSchema,
  SitemapsReportSchema,
  UrlDetailSchema,
  UrlsAggsQuerySchema,
} from '../components'

export const getAnalysesUsernameProjectSlug = os
  .route({
    method: 'GET',
    path: '/analyses/{username}/{project_slug}',
    tags: ['Project'],
    summary: 'List all analyses for a project',
    description: 'List all analyses for a project',
    successDescription: 'Successful operation',
  })
  .input(
    v.object({
      username: v.string(),
      project_slug: v.string(),
      page: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      size: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
    }),
  )
  .output(
    v.partial(
      v.object({
        count: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description(''),
          v.metadata({ readOnly: true }),
        ),
        next: v.pipe(v.string(), v.description(''), v.metadata({ readOnly: true })),
        page: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description(''),
          v.metadata({ readOnly: true }),
        ),
        previous: v.pipe(v.string(), v.description(''), v.metadata({ readOnly: true })),
        results: v.pipe(v.array(AnalysisSchema), v.description(''), v.metadata({ readOnly: true })),
        size: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description(''),
          v.metadata({ readOnly: true }),
        ),
      }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAnalysesUsernameProjectSlugAnalysisSlug = os
  .route({
    method: 'GET',
    path: '/analyses/{username}/{project_slug}/{analysis_slug}',
    tags: ['Analysis'],
    summary: 'Get an Analysis detail',
    description: 'Get an Analysis detail',
    successDescription: 'Successful operation',
  })
  .input(v.object({ username: v.string(), project_slug: v.string(), analysis_slug: v.string() }))
  .output(AnalysisDetailSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAnalysesUsernameProjectSlugAnalysisSlugCrawlStatistics = os
  .route({
    method: 'GET',
    path: '/analyses/{username}/{project_slug}/{analysis_slug}/crawl_statistics',
    tags: ['Analysis'],
    summary: 'Return global statistics for an analysis',
    description: 'Return global statistics for an analysis',
    successDescription: 'Successful operation',
  })
  .input(v.object({ username: v.string(), project_slug: v.string(), analysis_slug: v.string() }))
  .output(CrawlStatisticsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAnalysesUsernameProjectSlugAnalysisSlugCrawlStatisticsTime = os
  .route({
    method: 'GET',
    path: '/analyses/{username}/{project_slug}/{analysis_slug}/crawl_statistics/time',
    tags: ['Analysis'],
    summary: 'Return crawl statistics grouped by time frequency (1 min, 5 mins or 60 min)',
    description:
      'Return crawl statistics grouped by time frequency (1 min, 5 mins or 60 min) for an analysis',
    successDescription: 'Successful operation',
  })
  .input(
    v.object({
      username: v.string(),
      project_slug: v.string(),
      analysis_slug: v.string(),
      limit: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      ),
      frequency: v.picklist(['1mn', '5mn', '60mn']),
    }),
  )
  .output(CrawlStatisticsTimeSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAnalysesUsernameProjectSlugAnalysisSlugCrawlStatisticsUrlsListType = os
  .route({
    method: 'GET',
    path: '/analyses/{username}/{project_slug}/{analysis_slug}/crawl_statistics/urls/{list_type}',
    tags: ['Analysis'],
    summary:
      'Return a list of 1000 latest URLs crawled (all crawled URLs or only URLS with HTTP errors)',
    description:
      'Return a list of 1000 latest URLs crawled (all crawled URLs or only URLS with HTTP errors)',
  })
  .input(
    v.object({
      username: v.string(),
      project_slug: v.string(),
      analysis_slug: v.string(),
      list_type: v.picklist(['crawled', 'errors']),
    }),
  )
  .output(v.array(v.pipe(v.any(), v.description('Successful operation'))))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAnalysesUsernameProjectSlugAnalysisSlugFeaturesGanalyticsOrphanUrlsMediumSource = os
  .route({
    method: 'GET',
    path: '/analyses/{username}/{project_slug}/{analysis_slug}/features/ganalytics/orphan_urls/{medium}/{source}',
    tags: ['Analysis'],
    summary: 'List of Orphan URLs',
    description:
      'List of Orphan URLs. URLs which generated visits from the selected source according to Google Analytics data, but were not crawled with by the Botify crawler (either because no links to them were found on the website, or because the crawler was not allowed to follow these links according to the project settings).   For a search engine (medium: origanic; sources: all, aol, ask, baidu, bing, google, naver, yahoo, yandex) or a social network (medium: social; sources: all, facebook, google+, linkedin, pinterest, reddit, tumblr, twitter)',
    successDescription: 'Successful operation',
  })
  .input(
    v.object({
      username: v.string(),
      project_slug: v.string(),
      analysis_slug: v.string(),
      medium: v.picklist(['organic', 'social']),
      source: v.picklist([
        'all',
        'aol',
        'ask',
        'baidu',
        'bing',
        'facebook',
        'google',
        'google+',
        'linkedin',
        'naver',
        'pinterest',
        'reddit',
        'tumblr',
        'twitter',
        'yahoo',
        'yandex',
      ]),
      page: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      size: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
    }),
  )
  .output(
    v.partial(
      v.object({
        count: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description(''),
          v.metadata({ readOnly: true }),
        ),
        next: v.pipe(v.string(), v.description(''), v.metadata({ readOnly: true })),
        page: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description(''),
          v.metadata({ readOnly: true }),
        ),
        previous: v.pipe(v.string(), v.description(''), v.metadata({ readOnly: true })),
        results: v.pipe(
          v.array(CrawlOrphanURLsSchema),
          v.description(''),
          v.metadata({ readOnly: true }),
        ),
        size: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description(''),
          v.metadata({ readOnly: true }),
        ),
      }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAnalysesUsernameProjectSlugAnalysisSlugFeaturesLinksPercentiles = os
  .route({
    method: 'GET',
    path: '/analyses/{username}/{project_slug}/{analysis_slug}/features/links/percentiles',
    tags: ['Analysis'],
    summary: 'Get inlinks percentiles',
    description: 'Get inlinks percentiles',
    successDescription: 'Successful operation',
  })
  .input(v.object({ username: v.string(), project_slug: v.string(), analysis_slug: v.string() }))
  .output(LinksPercentilesSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAnalysesUsernameProjectSlugAnalysisSlugFeaturesPagerankLost = os
  .route({
    method: 'GET',
    path: '/analyses/{username}/{project_slug}/{analysis_slug}/features/pagerank/lost',
    tags: ['Analysis'],
    summary: 'Lost pagerank',
    description: 'Lost pagerank',
    successDescription: 'Successful operation',
  })
  .input(v.object({ username: v.string(), project_slug: v.string(), analysis_slug: v.string() }))
  .output(PageRankLostSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAnalysesUsernameProjectSlugAnalysisSlugFeaturesSitemapsReport = os
  .route({
    method: 'GET',
    path: '/analyses/{username}/{project_slug}/{analysis_slug}/features/sitemaps/report',
    tags: ['Analysis'],
    summary:
      'Get global information of the sitemaps found (sitemaps indexes, invalid sitemaps urls, etc',
    description:
      'Get global information of the sitemaps found (sitemaps indexes, invalid sitemaps urls, etc.)',
    successDescription: 'Successful operation',
  })
  .input(v.object({ username: v.string(), project_slug: v.string(), analysis_slug: v.string() }))
  .output(SitemapsReportSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAnalysesUsernameProjectSlugAnalysisSlugFeaturesSitemapsSamplesOutOfConfig = os
  .route({
    method: 'GET',
    path: '/analyses/{username}/{project_slug}/{analysis_slug}/features/sitemaps/samples/out_of_config',
    tags: ['Analysis'],
    summary: 'Sample list of URLs which were found in your sitemaps but outside of the',
    description:
      'Sample list of URLs which were found in your sitemaps but outside of the crawl perimeter defined for the project, for instance domain/subdomain or protocol (HTTP/HTTPS) not allowed in the crawl settings.',
    successDescription: 'Successful operation',
  })
  .input(
    v.object({
      username: v.string(),
      project_slug: v.string(),
      analysis_slug: v.string(),
      page: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      size: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
    }),
  )
  .output(
    v.partial(
      v.object({
        count: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description(''),
          v.metadata({ readOnly: true }),
        ),
        next: v.pipe(v.string(), v.description(''), v.metadata({ readOnly: true })),
        page: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description(''),
          v.metadata({ readOnly: true }),
        ),
        previous: v.pipe(v.string(), v.description(''), v.metadata({ readOnly: true })),
        results: v.pipe(v.array(v.string()), v.description(''), v.metadata({ readOnly: true })),
        size: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description(''),
          v.metadata({ readOnly: true }),
        ),
      }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAnalysesUsernameProjectSlugAnalysisSlugFeaturesSitemapsSamplesSitemapOnly = os
  .route({
    method: 'GET',
    path: '/analyses/{username}/{project_slug}/{analysis_slug}/features/sitemaps/samples/sitemap_only',
    tags: ['Analysis'],
    summary: 'Sample list of URLs which were found in your sitemaps, within the project',
    description:
      'Sample list of URLs which were found in your sitemaps, within the project allowed scope (allowed domains/subdomains/protocols), but not found by the Botify crawler.',
    successDescription: 'Successful operation',
  })
  .input(
    v.object({
      username: v.string(),
      project_slug: v.string(),
      analysis_slug: v.string(),
      page: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      size: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
    }),
  )
  .output(
    v.partial(
      v.object({
        count: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description(''),
          v.metadata({ readOnly: true }),
        ),
        next: v.pipe(v.string(), v.description(''), v.metadata({ readOnly: true })),
        page: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description(''),
          v.metadata({ readOnly: true }),
        ),
        previous: v.pipe(v.string(), v.description(''), v.metadata({ readOnly: true })),
        results: v.pipe(v.array(v.string()), v.description(''), v.metadata({ readOnly: true })),
        size: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description(''),
          v.metadata({ readOnly: true }),
        ),
      }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAnalysesUsernameProjectSlugAnalysisSlugFeaturesTopDomainsDomains = os
  .route({
    method: 'GET',
    path: '/analyses/{username}/{project_slug}/{analysis_slug}/features/top_domains/domains',
    tags: ['Analysis'],
    summary: 'Top domains',
    description: 'Top domains',
    successDescription: 'Successful operation',
  })
  .input(
    v.object({
      username: v.string(),
      project_slug: v.string(),
      analysis_slug: v.string(),
      page: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      size: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
    }),
  )
  .output(
    v.partial(
      v.object({
        count: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description(''),
          v.metadata({ readOnly: true }),
        ),
        next: v.pipe(v.string(), v.description(''), v.metadata({ readOnly: true })),
        page: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description(''),
          v.metadata({ readOnly: true }),
        ),
        previous: v.pipe(v.string(), v.description(''), v.metadata({ readOnly: true })),
        results: v.pipe(
          v.array(LinksTopDomainsSchema),
          v.description(''),
          v.metadata({ readOnly: true }),
        ),
        size: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description(''),
          v.metadata({ readOnly: true }),
        ),
      }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAnalysesUsernameProjectSlugAnalysisSlugFeaturesTopDomainsSubdomains = os
  .route({
    method: 'GET',
    path: '/analyses/{username}/{project_slug}/{analysis_slug}/features/top_domains/subdomains',
    tags: ['Analysis'],
    summary: 'Top subddomains',
    description: 'Top subddomains',
    successDescription: 'Successful operation',
  })
  .input(
    v.object({
      username: v.string(),
      project_slug: v.string(),
      analysis_slug: v.string(),
      page: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      size: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
    }),
  )
  .output(
    v.partial(
      v.object({
        count: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description(''),
          v.metadata({ readOnly: true }),
        ),
        next: v.pipe(v.string(), v.description(''), v.metadata({ readOnly: true })),
        page: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description(''),
          v.metadata({ readOnly: true }),
        ),
        previous: v.pipe(v.string(), v.description(''), v.metadata({ readOnly: true })),
        results: v.pipe(
          v.array(LinksTopDomainsSchema),
          v.description(''),
          v.metadata({ readOnly: true }),
        ),
        size: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description(''),
          v.metadata({ readOnly: true }),
        ),
      }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAnalysesUsernameProjectSlugAnalysisSlugUrls = os
  .route({
    method: 'POST',
    path: '/analyses/{username}/{project_slug}/{analysis_slug}/urls',
    tags: ['Analysis'],
    summary: 'Executes a query and returns a paginated response',
    description: 'Executes a query and returns a paginated response',
    successDescription: 'Successful operation',
  })
  .input(
    v.object({
      username: v.string(),
      project_slug: v.string(),
      analysis_slug: v.string(),
      area: v.optional(
        v.optional(
          v.picklist(['current', 'disappeared', 'new', 'search_engines_orphans']),
          'current',
        ),
      ),
      page: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      ),
      size: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      ),
      fields: v.optional(
        v.pipe(v.array(v.string()), v.description(''), v.metadata({ readOnly: false })),
      ),
      filters: v.optional(v.pipe(v.object({}), v.description(''), v.metadata({ readOnly: false }))),
      sort: v.optional(
        v.pipe(v.array(v.object({})), v.description(''), v.metadata({ readOnly: false })),
      ),
    }),
  )
  .output(
    v.partial(
      v.object({
        count: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description(''),
          v.metadata({ readOnly: true }),
        ),
        next: v.pipe(v.string(), v.description(''), v.metadata({ readOnly: true })),
        page: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description(''),
          v.metadata({ readOnly: true }),
        ),
        previous: v.pipe(v.string(), v.description(''), v.metadata({ readOnly: true })),
        results: v.pipe(
          v.array(UrlDetailSchema),
          v.description(''),
          v.metadata({ readOnly: true }),
        ),
        size: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description(''),
          v.metadata({ readOnly: true }),
        ),
      }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAnalysesUsernameProjectSlugAnalysisSlugUrlsAggs = os
  .route({
    method: 'POST',
    path: '/analyses/{username}/{project_slug}/{analysis_slug}/urls/aggs',
    tags: ['Analysis'],
    summary: 'Query aggregator',
    description: 'Query aggregator. It accepts multiple queries',
  })
  .input(
    v.object({
      username: v.string(),
      project_slug: v.string(),
      analysis_slug: v.string(),
      area: v.optional(
        v.optional(
          v.picklist(['current', 'disappeared', 'new', 'search_engines_orphans']),
          'current',
        ),
      ),
    }),
  )
  .output(v.array(v.pipe(v.any(), v.description('Successful operation'))))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAnalysesUsernameProjectSlugAnalysisSlugUrlsDatamodel = os
  .route({
    method: 'GET',
    path: '/analyses/{username}/{project_slug}/{analysis_slug}/urls/datamodel',
    tags: ['Analysis'],
    summary: 'Gets an Analysis datamodel',
    description: 'Gets an Analysis datamodel',
    successDescription: 'Successful operation',
  })
  .input(
    v.object({
      username: v.string(),
      project_slug: v.string(),
      analysis_slug: v.string(),
      area: v.optional(
        v.optional(
          v.picklist(['current', 'disappeared', 'new', 'search_engines_orphans']),
          'current',
        ),
      ),
    }),
  )
  .output(CrawlDatamodelSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAnalysesUsernameProjectSlugAnalysisSlugUrlsExport = os
  .route({
    method: 'GET',
    path: '/analyses/{username}/{project_slug}/{analysis_slug}/urls/export',
    tags: ['Analysis'],
    summary: 'A list of the CSV Exports requests and their current status',
    description: 'A list of the CSV Exports requests and their current status',
    successDescription: 'Successful operation',
  })
  .input(
    v.object({
      username: v.string(),
      project_slug: v.string(),
      analysis_slug: v.string(),
      page: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      size: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
    }),
  )
  .output(
    v.partial(
      v.object({
        count: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description(''),
          v.metadata({ readOnly: true }),
        ),
        next: v.pipe(v.string(), v.description(''), v.metadata({ readOnly: true })),
        page: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description(''),
          v.metadata({ readOnly: true }),
        ),
        previous: v.pipe(v.string(), v.description(''), v.metadata({ readOnly: true })),
        results: v.pipe(
          v.array(CsvExportStatusSchema),
          v.description(''),
          v.metadata({ readOnly: true }),
        ),
        size: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description(''),
          v.metadata({ readOnly: true }),
        ),
      }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAnalysesUsernameProjectSlugAnalysisSlugUrlsExport = os
  .route({
    method: 'POST',
    path: '/analyses/{username}/{project_slug}/{analysis_slug}/urls/export',
    tags: ['Analysis'],
    summary:
      'Creates a new UrlExport object and starts a task that will export the results into a csv',
    description:
      'Creates a new UrlExport object and starts a task that will export the results into a csv. Returns the model id that manages the task',
    successStatus: 201,
    successDescription: 'Successful operation',
  })
  .input(
    v.object({
      username: v.string(),
      project_slug: v.string(),
      analysis_slug: v.string(),
      area: v.optional(
        v.optional(
          v.picklist(['current', 'disappeared', 'new', 'search_engines_orphans']),
          'current',
        ),
      ),
      fields: v.optional(
        v.pipe(v.array(v.string()), v.description(''), v.metadata({ readOnly: false })),
      ),
      filters: v.optional(v.pipe(v.object({}), v.description(''), v.metadata({ readOnly: false }))),
      sort: v.optional(
        v.pipe(v.array(v.object({})), v.description(''), v.metadata({ readOnly: false })),
      ),
    }),
  )
  .output(CsvExportStatusSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAnalysesUsernameProjectSlugAnalysisSlugUrlsExportUrlExportId = os
  .route({
    method: 'GET',
    path: '/analyses/{username}/{project_slug}/{analysis_slug}/urls/export/{url_export_id}',
    tags: ['Analysis'],
    summary: 'Checks the status of an CSVUrlExportJob object',
    description:
      'Checks the status of an CSVUrlExportJob object. Returns json object with the status.',
    successDescription: 'Successful operation',
  })
  .input(
    v.object({
      username: v.string(),
      project_slug: v.string(),
      analysis_slug: v.string(),
      url_export_id: v.string(),
    }),
  )
  .output(CsvExportStatusSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAnalysesUsernameProjectSlugAnalysisSlugUrlsSuggestedFilters = os
  .route({
    method: 'POST',
    path: '/analyses/{username}/{project_slug}/{analysis_slug}/urls/suggested_filters',
    tags: ['Analysis'],
    summary: 'Return most frequent segments (= suggested patterns in the previous version)',
    description:
      'Return most frequent segments (= suggested patterns in the previous version) for a Botify Query.',
    successStatus: 201,
    successDescription: 'Successful operation',
  })
  .input(
    v.object({
      username: v.string(),
      project_slug: v.string(),
      analysis_slug: v.string(),
      area: v.optional(v.optional(v.picklist(['current', 'new']), 'current')),
      aggs: v.optional(
        v.pipe(v.array(v.object({})), v.description(''), v.metadata({ readOnly: false })),
      ),
      filters: v.optional(v.pipe(v.object({}), v.description(''), v.metadata({ readOnly: false }))),
    }),
  )
  .output(UrlsAggsQuerySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAnalysesUsernameProjectSlugAnalysisSlugUrlsUrl = os
  .route({
    method: 'GET',
    path: '/analyses/{username}/{project_slug}/{analysis_slug}/urls/{url}',
    tags: ['Analysis'],
    summary: 'Gets the detail of an URL for an analysis',
    description: 'Gets the detail of an URL for an analysis',
    successDescription: 'Successful operation',
  })
  .input(
    v.object({
      username: v.string(),
      project_slug: v.string(),
      analysis_slug: v.string(),
      url: v.string(),
      fields: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
        ),
      ),
    }),
  )
  .output(UrlDetailSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
