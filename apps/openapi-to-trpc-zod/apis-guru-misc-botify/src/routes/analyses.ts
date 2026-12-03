import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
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
      z.object({
        username: z.string(),
        project_slug: z.string(),
        page: z.int().exactOptional(),
        size: z.int().exactOptional(),
      }),
    )
    .output(
      z.object({
        count: z.int().meta({ description: '', readOnly: true }).exactOptional(),
        next: z.string().meta({ description: '', readOnly: true }).exactOptional(),
        page: z.int().meta({ description: '', readOnly: true }).exactOptional(),
        previous: z.string().meta({ description: '', readOnly: true }).exactOptional(),
        results: z.array(AnalysisSchema).meta({ description: '', readOnly: true }).exactOptional(),
        size: z.int().meta({ description: '', readOnly: true }).exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAnalysesUsernameProjectSlugAnalysisSlug: t.procedure
    .input(z.object({ username: z.string(), project_slug: z.string(), analysis_slug: z.string() }))
    .output(AnalysisDetailSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAnalysesUsernameProjectSlugAnalysisSlugCrawlStatistics: t.procedure
    .input(z.object({ username: z.string(), project_slug: z.string(), analysis_slug: z.string() }))
    .output(CrawlStatisticsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAnalysesUsernameProjectSlugAnalysisSlugCrawlStatisticsTime: t.procedure
    .input(
      z.object({
        username: z.string(),
        project_slug: z.string(),
        analysis_slug: z.string(),
        limit: z.int32().exactOptional(),
        frequency: z.enum(['1mn', '5mn', '60mn']),
      }),
    )
    .output(CrawlStatisticsTimeSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAnalysesUsernameProjectSlugAnalysisSlugCrawlStatisticsUrlsListType: t.procedure
    .input(
      z.object({
        username: z.string(),
        project_slug: z.string(),
        analysis_slug: z.string(),
        list_type: z.enum(['crawled', 'errors']),
      }),
    )
    .output(z.array(z.any().meta({ description: 'Successful operation' })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAnalysesUsernameProjectSlugAnalysisSlugFeaturesGanalyticsOrphanUrlsMediumSource: t.procedure
    .input(
      z.object({
        username: z.string(),
        project_slug: z.string(),
        analysis_slug: z.string(),
        medium: z.enum(['organic', 'social']),
        source: z.enum([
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
        page: z.int().exactOptional(),
        size: z.int().exactOptional(),
      }),
    )
    .output(
      z.object({
        count: z.int().meta({ description: '', readOnly: true }).exactOptional(),
        next: z.string().meta({ description: '', readOnly: true }).exactOptional(),
        page: z.int().meta({ description: '', readOnly: true }).exactOptional(),
        previous: z.string().meta({ description: '', readOnly: true }).exactOptional(),
        results: z
          .array(CrawlOrphanURLsSchema)
          .meta({ description: '', readOnly: true })
          .exactOptional(),
        size: z.int().meta({ description: '', readOnly: true }).exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAnalysesUsernameProjectSlugAnalysisSlugFeaturesLinksPercentiles: t.procedure
    .input(z.object({ username: z.string(), project_slug: z.string(), analysis_slug: z.string() }))
    .output(LinksPercentilesSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAnalysesUsernameProjectSlugAnalysisSlugFeaturesPagerankLost: t.procedure
    .input(z.object({ username: z.string(), project_slug: z.string(), analysis_slug: z.string() }))
    .output(PageRankLostSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAnalysesUsernameProjectSlugAnalysisSlugFeaturesSitemapsReport: t.procedure
    .input(z.object({ username: z.string(), project_slug: z.string(), analysis_slug: z.string() }))
    .output(SitemapsReportSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAnalysesUsernameProjectSlugAnalysisSlugFeaturesSitemapsSamplesOutOfConfig: t.procedure
    .input(
      z.object({
        username: z.string(),
        project_slug: z.string(),
        analysis_slug: z.string(),
        page: z.int().exactOptional(),
        size: z.int().exactOptional(),
      }),
    )
    .output(
      z.object({
        count: z.int().meta({ description: '', readOnly: true }).exactOptional(),
        next: z.string().meta({ description: '', readOnly: true }).exactOptional(),
        page: z.int().meta({ description: '', readOnly: true }).exactOptional(),
        previous: z.string().meta({ description: '', readOnly: true }).exactOptional(),
        results: z.array(z.string()).meta({ description: '', readOnly: true }).exactOptional(),
        size: z.int().meta({ description: '', readOnly: true }).exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAnalysesUsernameProjectSlugAnalysisSlugFeaturesSitemapsSamplesSitemapOnly: t.procedure
    .input(
      z.object({
        username: z.string(),
        project_slug: z.string(),
        analysis_slug: z.string(),
        page: z.int().exactOptional(),
        size: z.int().exactOptional(),
      }),
    )
    .output(
      z.object({
        count: z.int().meta({ description: '', readOnly: true }).exactOptional(),
        next: z.string().meta({ description: '', readOnly: true }).exactOptional(),
        page: z.int().meta({ description: '', readOnly: true }).exactOptional(),
        previous: z.string().meta({ description: '', readOnly: true }).exactOptional(),
        results: z.array(z.string()).meta({ description: '', readOnly: true }).exactOptional(),
        size: z.int().meta({ description: '', readOnly: true }).exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAnalysesUsernameProjectSlugAnalysisSlugFeaturesTopDomainsDomains: t.procedure
    .input(
      z.object({
        username: z.string(),
        project_slug: z.string(),
        analysis_slug: z.string(),
        page: z.int().exactOptional(),
        size: z.int().exactOptional(),
      }),
    )
    .output(
      z.object({
        count: z.int().meta({ description: '', readOnly: true }).exactOptional(),
        next: z.string().meta({ description: '', readOnly: true }).exactOptional(),
        page: z.int().meta({ description: '', readOnly: true }).exactOptional(),
        previous: z.string().meta({ description: '', readOnly: true }).exactOptional(),
        results: z
          .array(LinksTopDomainsSchema)
          .meta({ description: '', readOnly: true })
          .exactOptional(),
        size: z.int().meta({ description: '', readOnly: true }).exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAnalysesUsernameProjectSlugAnalysisSlugFeaturesTopDomainsSubdomains: t.procedure
    .input(
      z.object({
        username: z.string(),
        project_slug: z.string(),
        analysis_slug: z.string(),
        page: z.int().exactOptional(),
        size: z.int().exactOptional(),
      }),
    )
    .output(
      z.object({
        count: z.int().meta({ description: '', readOnly: true }).exactOptional(),
        next: z.string().meta({ description: '', readOnly: true }).exactOptional(),
        page: z.int().meta({ description: '', readOnly: true }).exactOptional(),
        previous: z.string().meta({ description: '', readOnly: true }).exactOptional(),
        results: z
          .array(LinksTopDomainsSchema)
          .meta({ description: '', readOnly: true })
          .exactOptional(),
        size: z.int().meta({ description: '', readOnly: true }).exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAnalysesUsernameProjectSlugAnalysisSlugUrls: t.procedure
    .input(
      z.object({
        username: z.string(),
        project_slug: z.string(),
        analysis_slug: z.string(),
        area: z
          .enum(['current', 'disappeared', 'new', 'search_engines_orphans'])
          .default('current')
          .exactOptional(),
        page: z.int32().exactOptional(),
        size: z.int32().exactOptional(),
        fields: z.array(z.string()).meta({ description: '', readOnly: false }).exactOptional(),
        filters: z.object({}).meta({ description: '', readOnly: false }).exactOptional(),
        sort: z.array(z.object({})).meta({ description: '', readOnly: false }).exactOptional(),
      }),
    )
    .output(
      z.object({
        count: z.int().meta({ description: '', readOnly: true }).exactOptional(),
        next: z.string().meta({ description: '', readOnly: true }).exactOptional(),
        page: z.int().meta({ description: '', readOnly: true }).exactOptional(),
        previous: z.string().meta({ description: '', readOnly: true }).exactOptional(),
        results: z.array(UrlDetailSchema).meta({ description: '', readOnly: true }).exactOptional(),
        size: z.int().meta({ description: '', readOnly: true }).exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAnalysesUsernameProjectSlugAnalysisSlugUrlsAggs: t.procedure
    .input(
      z.object({
        username: z.string(),
        project_slug: z.string(),
        analysis_slug: z.string(),
        area: z
          .enum(['current', 'disappeared', 'new', 'search_engines_orphans'])
          .default('current')
          .exactOptional(),
        body: UrlsAggsQueriesSchema,
      }),
    )
    .output(z.array(z.any().meta({ description: 'Successful operation' })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAnalysesUsernameProjectSlugAnalysisSlugUrlsDatamodel: t.procedure
    .input(
      z.object({
        username: z.string(),
        project_slug: z.string(),
        analysis_slug: z.string(),
        area: z
          .enum(['current', 'disappeared', 'new', 'search_engines_orphans'])
          .default('current')
          .exactOptional(),
      }),
    )
    .output(CrawlDatamodelSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAnalysesUsernameProjectSlugAnalysisSlugUrlsExport: t.procedure
    .input(
      z.object({
        username: z.string(),
        project_slug: z.string(),
        analysis_slug: z.string(),
        page: z.int().exactOptional(),
        size: z.int().exactOptional(),
      }),
    )
    .output(
      z.object({
        count: z.int().meta({ description: '', readOnly: true }).exactOptional(),
        next: z.string().meta({ description: '', readOnly: true }).exactOptional(),
        page: z.int().meta({ description: '', readOnly: true }).exactOptional(),
        previous: z.string().meta({ description: '', readOnly: true }).exactOptional(),
        results: z
          .array(CsvExportStatusSchema)
          .meta({ description: '', readOnly: true })
          .exactOptional(),
        size: z.int().meta({ description: '', readOnly: true }).exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAnalysesUsernameProjectSlugAnalysisSlugUrlsExport: t.procedure
    .input(
      z.object({
        username: z.string(),
        project_slug: z.string(),
        analysis_slug: z.string(),
        area: z
          .enum(['current', 'disappeared', 'new', 'search_engines_orphans'])
          .default('current')
          .exactOptional(),
        fields: z.array(z.string()).meta({ description: '', readOnly: false }).exactOptional(),
        filters: z.object({}).meta({ description: '', readOnly: false }).exactOptional(),
        sort: z.array(z.object({})).meta({ description: '', readOnly: false }).exactOptional(),
      }),
    )
    .output(CsvExportStatusSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAnalysesUsernameProjectSlugAnalysisSlugUrlsExportUrlExportId: t.procedure
    .input(
      z.object({
        username: z.string(),
        project_slug: z.string(),
        analysis_slug: z.string(),
        url_export_id: z.string(),
      }),
    )
    .output(CsvExportStatusSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAnalysesUsernameProjectSlugAnalysisSlugUrlsSuggestedFilters: t.procedure
    .input(
      z.object({
        username: z.string(),
        project_slug: z.string(),
        analysis_slug: z.string(),
        area: z.enum(['current', 'new']).default('current').exactOptional(),
        aggs: z.array(z.object({})).meta({ description: '', readOnly: false }).exactOptional(),
        filters: z.object({}).meta({ description: '', readOnly: false }).exactOptional(),
      }),
    )
    .output(UrlsAggsQuerySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAnalysesUsernameProjectSlugAnalysisSlugUrlsUrl: t.procedure
    .input(
      z.object({
        username: z.string(),
        project_slug: z.string(),
        analysis_slug: z.string(),
        url: z.string(),
        fields: z.array(z.string()).exactOptional(),
      }),
    )
    .output(UrlDetailSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
