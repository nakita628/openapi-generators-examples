import { os } from '@orpc/server'
import { type } from 'arktype'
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
    type({
      username: type('string'),
      project_slug: type('string'),
      'page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'size?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    }),
  )
  .output(
    type({
      'count?': type('number.integer').describe(''),
      'next?': type('string').describe(''),
      'page?': type('number.integer').describe(''),
      'previous?': type('string').describe(''),
      'results?': type(AnalysisSchema).array().describe(''),
      'size?': type('number.integer').describe(''),
    }),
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
  .input(
    type({ username: type('string'), project_slug: type('string'), analysis_slug: type('string') }),
  )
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
  .input(
    type({ username: type('string'), project_slug: type('string'), analysis_slug: type('string') }),
  )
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
    type({
      username: type('string'),
      project_slug: type('string'),
      analysis_slug: type('string'),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      frequency: type("'1mn' | '5mn' | '60mn'"),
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
    type({
      username: type('string'),
      project_slug: type('string'),
      analysis_slug: type('string'),
      list_type: type("'crawled' | 'errors'"),
    }),
  )
  .output(type(type('unknown').describe('Successful operation')).array())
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
    type({
      username: type('string'),
      project_slug: type('string'),
      analysis_slug: type('string'),
      medium: type("'organic' | 'social'"),
      source: type(
        "'all' | 'aol' | 'ask' | 'baidu' | 'bing' | 'facebook' | 'google' | 'google+' | 'linkedin' | 'naver' | 'pinterest' | 'reddit' | 'tumblr' | 'twitter' | 'yahoo' | 'yandex'",
      ),
      'page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'size?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    }),
  )
  .output(
    type({
      'count?': type('number.integer').describe(''),
      'next?': type('string').describe(''),
      'page?': type('number.integer').describe(''),
      'previous?': type('string').describe(''),
      'results?': type(CrawlOrphanURLsSchema).array().describe(''),
      'size?': type('number.integer').describe(''),
    }),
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
  .input(
    type({ username: type('string'), project_slug: type('string'), analysis_slug: type('string') }),
  )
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
  .input(
    type({ username: type('string'), project_slug: type('string'), analysis_slug: type('string') }),
  )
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
  .input(
    type({ username: type('string'), project_slug: type('string'), analysis_slug: type('string') }),
  )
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
    type({
      username: type('string'),
      project_slug: type('string'),
      analysis_slug: type('string'),
      'page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'size?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    }),
  )
  .output(
    type({
      'count?': type('number.integer').describe(''),
      'next?': type('string').describe(''),
      'page?': type('number.integer').describe(''),
      'previous?': type('string').describe(''),
      'results?': type('string[]').describe(''),
      'size?': type('number.integer').describe(''),
    }),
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
    type({
      username: type('string'),
      project_slug: type('string'),
      analysis_slug: type('string'),
      'page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'size?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    }),
  )
  .output(
    type({
      'count?': type('number.integer').describe(''),
      'next?': type('string').describe(''),
      'page?': type('number.integer').describe(''),
      'previous?': type('string').describe(''),
      'results?': type('string[]').describe(''),
      'size?': type('number.integer').describe(''),
    }),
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
    type({
      username: type('string'),
      project_slug: type('string'),
      analysis_slug: type('string'),
      'page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'size?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    }),
  )
  .output(
    type({
      'count?': type('number.integer').describe(''),
      'next?': type('string').describe(''),
      'page?': type('number.integer').describe(''),
      'previous?': type('string').describe(''),
      'results?': type(LinksTopDomainsSchema).array().describe(''),
      'size?': type('number.integer').describe(''),
    }),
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
    type({
      username: type('string'),
      project_slug: type('string'),
      analysis_slug: type('string'),
      'page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'size?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    }),
  )
  .output(
    type({
      'count?': type('number.integer').describe(''),
      'next?': type('string').describe(''),
      'page?': type('number.integer').describe(''),
      'previous?': type('string').describe(''),
      'results?': type(LinksTopDomainsSchema).array().describe(''),
      'size?': type('number.integer').describe(''),
    }),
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
    type({
      username: type('string'),
      project_slug: type('string'),
      analysis_slug: type('string'),
      'area?': type("'current' | 'disappeared' | 'new' | 'search_engines_orphans'"),
      'page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'size?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'fields?': type('string[]').describe(''),
      'filters?': type({}).describe(''),
      'sort?': type(type({})).array().describe(''),
    }),
  )
  .output(
    type({
      'count?': type('number.integer').describe(''),
      'next?': type('string').describe(''),
      'page?': type('number.integer').describe(''),
      'previous?': type('string').describe(''),
      'results?': type(UrlDetailSchema).array().describe(''),
      'size?': type('number.integer').describe(''),
    }),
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
    type({
      username: type('string'),
      project_slug: type('string'),
      analysis_slug: type('string'),
      'area?': type("'current' | 'disappeared' | 'new' | 'search_engines_orphans'"),
    }),
  )
  .output(type(type('unknown').describe('Successful operation')).array())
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
    type({
      username: type('string'),
      project_slug: type('string'),
      analysis_slug: type('string'),
      'area?': type("'current' | 'disappeared' | 'new' | 'search_engines_orphans'"),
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
    type({
      username: type('string'),
      project_slug: type('string'),
      analysis_slug: type('string'),
      'page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'size?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    }),
  )
  .output(
    type({
      'count?': type('number.integer').describe(''),
      'next?': type('string').describe(''),
      'page?': type('number.integer').describe(''),
      'previous?': type('string').describe(''),
      'results?': type(CsvExportStatusSchema).array().describe(''),
      'size?': type('number.integer').describe(''),
    }),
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
    type({
      username: type('string'),
      project_slug: type('string'),
      analysis_slug: type('string'),
      'area?': type("'current' | 'disappeared' | 'new' | 'search_engines_orphans'"),
      'fields?': type('string[]').describe(''),
      'filters?': type({}).describe(''),
      'sort?': type(type({})).array().describe(''),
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
    type({
      username: type('string'),
      project_slug: type('string'),
      analysis_slug: type('string'),
      url_export_id: type('string'),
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
    type({
      username: type('string'),
      project_slug: type('string'),
      analysis_slug: type('string'),
      'area?': type("'current' | 'new'"),
      'aggs?': type(type({})).array().describe(''),
      'filters?': type({}).describe(''),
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
    type({
      username: type('string'),
      project_slug: type('string'),
      analysis_slug: type('string'),
      url: type('string'),
      'fields?': type('unknown').pipe(
        (data) => {
          if (typeof data !== 'string') return data
          const text = data
          return text === '' ? [] : text.split(',')
        },
        type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      ),
    }),
  )
  .output(UrlDetailSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
