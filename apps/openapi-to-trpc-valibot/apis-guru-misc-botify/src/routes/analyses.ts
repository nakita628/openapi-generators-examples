import { initTRPC, TRPCError } from '@trpc/server'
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
  UrlsAggsQueriesSchema,
  UrlsAggsQuerySchema,
} from '../components'

const t = initTRPC.create()

export const analysesRouter = t.router({
  getAnalysesUsernameProjectSlug: t.procedure
    .input(
      v.object({
        username: v.string(),
        project_slug: v.string(),
        page: v.optional(v.pipe(v.number(), v.integer())),
        size: v.optional(v.pipe(v.number(), v.integer())),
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
            v.array(AnalysisSchema),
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAnalysesUsernameProjectSlugAnalysisSlug: t.procedure
    .input(v.object({ username: v.string(), project_slug: v.string(), analysis_slug: v.string() }))
    .output(AnalysisDetailSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAnalysesUsernameProjectSlugAnalysisSlugCrawlStatistics: t.procedure
    .input(v.object({ username: v.string(), project_slug: v.string(), analysis_slug: v.string() }))
    .output(CrawlStatisticsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAnalysesUsernameProjectSlugAnalysisSlugCrawlStatisticsTime: t.procedure
    .input(
      v.object({
        username: v.string(),
        project_slug: v.string(),
        analysis_slug: v.string(),
        limit: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
        frequency: v.picklist(['1mn', '5mn', '60mn']),
      }),
    )
    .output(CrawlStatisticsTimeSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAnalysesUsernameProjectSlugAnalysisSlugCrawlStatisticsUrlsListType: t.procedure
    .input(
      v.object({
        username: v.string(),
        project_slug: v.string(),
        analysis_slug: v.string(),
        list_type: v.picklist(['crawled', 'errors']),
      }),
    )
    .output(v.array(v.pipe(v.any(), v.description('Successful operation'))))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAnalysesUsernameProjectSlugAnalysisSlugFeaturesGanalyticsOrphanUrlsMediumSource: t.procedure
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
        page: v.optional(v.pipe(v.number(), v.integer())),
        size: v.optional(v.pipe(v.number(), v.integer())),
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAnalysesUsernameProjectSlugAnalysisSlugFeaturesLinksPercentiles: t.procedure
    .input(v.object({ username: v.string(), project_slug: v.string(), analysis_slug: v.string() }))
    .output(LinksPercentilesSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAnalysesUsernameProjectSlugAnalysisSlugFeaturesPagerankLost: t.procedure
    .input(v.object({ username: v.string(), project_slug: v.string(), analysis_slug: v.string() }))
    .output(PageRankLostSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAnalysesUsernameProjectSlugAnalysisSlugFeaturesSitemapsReport: t.procedure
    .input(v.object({ username: v.string(), project_slug: v.string(), analysis_slug: v.string() }))
    .output(SitemapsReportSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAnalysesUsernameProjectSlugAnalysisSlugFeaturesSitemapsSamplesOutOfConfig: t.procedure
    .input(
      v.object({
        username: v.string(),
        project_slug: v.string(),
        analysis_slug: v.string(),
        page: v.optional(v.pipe(v.number(), v.integer())),
        size: v.optional(v.pipe(v.number(), v.integer())),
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAnalysesUsernameProjectSlugAnalysisSlugFeaturesSitemapsSamplesSitemapOnly: t.procedure
    .input(
      v.object({
        username: v.string(),
        project_slug: v.string(),
        analysis_slug: v.string(),
        page: v.optional(v.pipe(v.number(), v.integer())),
        size: v.optional(v.pipe(v.number(), v.integer())),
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAnalysesUsernameProjectSlugAnalysisSlugFeaturesTopDomainsDomains: t.procedure
    .input(
      v.object({
        username: v.string(),
        project_slug: v.string(),
        analysis_slug: v.string(),
        page: v.optional(v.pipe(v.number(), v.integer())),
        size: v.optional(v.pipe(v.number(), v.integer())),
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAnalysesUsernameProjectSlugAnalysisSlugFeaturesTopDomainsSubdomains: t.procedure
    .input(
      v.object({
        username: v.string(),
        project_slug: v.string(),
        analysis_slug: v.string(),
        page: v.optional(v.pipe(v.number(), v.integer())),
        size: v.optional(v.pipe(v.number(), v.integer())),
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAnalysesUsernameProjectSlugAnalysisSlugUrls: t.procedure
    .input(
      v.object({
        username: v.string(),
        project_slug: v.string(),
        analysis_slug: v.string(),
        area: v.optional(
          v.picklist(['current', 'disappeared', 'new', 'search_engines_orphans']),
          'current',
        ),
        page: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
        size: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
        fields: v.optional(
          v.pipe(v.array(v.string()), v.description(''), v.metadata({ readOnly: false })),
        ),
        filters: v.optional(
          v.pipe(v.object({}), v.description(''), v.metadata({ readOnly: false })),
        ),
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAnalysesUsernameProjectSlugAnalysisSlugUrlsAggs: t.procedure
    .input(
      v.object({
        username: v.string(),
        project_slug: v.string(),
        analysis_slug: v.string(),
        area: v.optional(
          v.picklist(['current', 'disappeared', 'new', 'search_engines_orphans']),
          'current',
        ),
        body: UrlsAggsQueriesSchema,
      }),
    )
    .output(v.array(v.pipe(v.any(), v.description('Successful operation'))))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAnalysesUsernameProjectSlugAnalysisSlugUrlsDatamodel: t.procedure
    .input(
      v.object({
        username: v.string(),
        project_slug: v.string(),
        analysis_slug: v.string(),
        area: v.optional(
          v.picklist(['current', 'disappeared', 'new', 'search_engines_orphans']),
          'current',
        ),
      }),
    )
    .output(CrawlDatamodelSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAnalysesUsernameProjectSlugAnalysisSlugUrlsExport: t.procedure
    .input(
      v.object({
        username: v.string(),
        project_slug: v.string(),
        analysis_slug: v.string(),
        page: v.optional(v.pipe(v.number(), v.integer())),
        size: v.optional(v.pipe(v.number(), v.integer())),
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAnalysesUsernameProjectSlugAnalysisSlugUrlsExport: t.procedure
    .input(
      v.object({
        username: v.string(),
        project_slug: v.string(),
        analysis_slug: v.string(),
        area: v.optional(
          v.picklist(['current', 'disappeared', 'new', 'search_engines_orphans']),
          'current',
        ),
        fields: v.optional(
          v.pipe(v.array(v.string()), v.description(''), v.metadata({ readOnly: false })),
        ),
        filters: v.optional(
          v.pipe(v.object({}), v.description(''), v.metadata({ readOnly: false })),
        ),
        sort: v.optional(
          v.pipe(v.array(v.object({})), v.description(''), v.metadata({ readOnly: false })),
        ),
      }),
    )
    .output(CsvExportStatusSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAnalysesUsernameProjectSlugAnalysisSlugUrlsExportUrlExportId: t.procedure
    .input(
      v.object({
        username: v.string(),
        project_slug: v.string(),
        analysis_slug: v.string(),
        url_export_id: v.string(),
      }),
    )
    .output(CsvExportStatusSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAnalysesUsernameProjectSlugAnalysisSlugUrlsSuggestedFilters: t.procedure
    .input(
      v.object({
        username: v.string(),
        project_slug: v.string(),
        analysis_slug: v.string(),
        area: v.optional(v.picklist(['current', 'new']), 'current'),
        aggs: v.optional(
          v.pipe(v.array(v.object({})), v.description(''), v.metadata({ readOnly: false })),
        ),
        filters: v.optional(
          v.pipe(v.object({}), v.description(''), v.metadata({ readOnly: false })),
        ),
      }),
    )
    .output(UrlsAggsQuerySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAnalysesUsernameProjectSlugAnalysisSlugUrlsUrl: t.procedure
    .input(
      v.object({
        username: v.string(),
        project_slug: v.string(),
        analysis_slug: v.string(),
        url: v.string(),
        fields: v.optional(v.array(v.string())),
      }),
    )
    .output(UrlDetailSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
