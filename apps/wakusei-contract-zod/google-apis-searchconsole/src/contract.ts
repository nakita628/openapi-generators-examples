import { oc } from '@orpc/contract'
import * as z from 'zod'
import {
  ApiDimensionFilterGroupSchema,
  InspectUrlIndexResponseSchema,
  RunMobileFriendlyTestResponseSchema,
  SearchAnalyticsQueryResponseSchema,
  SitemapsListResponseSchema,
  SitesListResponseSchema,
  WmxSiteSchema,
  WmxSitemapSchema,
} from './components'

export const contract = {
  postV1UrlInspectionIndexInspect: oc
    .route({
      method: 'POST',
      path: '/v1/urlInspection/index:inspect',
      tags: ['urlInspection'],
      description: 'Index inspection.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        inspectionUrl: z
          .string()
          .meta({
            description:
              'Required. URL to inspect. Must be under the property specified in "site_url".',
          })
          .exactOptional(),
        languageCode: z
          .string()
          .meta({
            description:
              'Optional. An [IETF BCP-47](https://en.wikipedia.org/wiki/IETF_language_tag) language code representing the requested language for translated issue messages, e.g. "en-US", "or "de-CH". Default value is "en-US".',
          })
          .exactOptional(),
        siteUrl: z
          .string()
          .meta({
            description:
              'Required. The URL of the property as defined in Search Console. **Examples:** `http://www.example.com/` for a URL-prefix property, or `sc-domain:example.com` for a Domain property.',
          })
          .exactOptional(),
      }),
    )
    .output(InspectUrlIndexResponseSchema),
  postV1UrlTestingToolsMobileFriendlyTestRun: oc
    .route({
      method: 'POST',
      path: '/v1/urlTestingTools/mobileFriendlyTest:run',
      tags: ['urlTestingTools'],
      description: 'Runs Mobile-Friendly Test for a given URL.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        requestScreenshot: z
          .boolean()
          .meta({ description: 'Whether or not screenshot is requested. Default is false.' })
          .exactOptional(),
        url: z.string().meta({ description: 'URL for inspection.' }).exactOptional(),
      }),
    )
    .output(RunMobileFriendlyTestResponseSchema),
  getWebmastersV3Sites: oc
    .route({
      method: 'GET',
      path: '/webmasters/v3/sites',
      tags: ['sites'],
      description: " Lists the user's Search Console sites.",
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
      }),
    )
    .output(SitesListResponseSchema),
  getWebmastersV3SitesSiteUrl: oc
    .route({
      method: 'GET',
      path: '/webmasters/v3/sites/{siteUrl}',
      tags: ['sites'],
      description: ' Retrieves information about specific site.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        siteUrl: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
      }),
    )
    .output(WmxSiteSchema),
  putWebmastersV3SitesSiteUrl: oc
    .route({
      method: 'PUT',
      path: '/webmasters/v3/sites/{siteUrl}',
      tags: ['sites'],
      description: " Adds a site to the set of the user's sites in Search Console.",
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        siteUrl: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
      }),
    ),
  deleteWebmastersV3SitesSiteUrl: oc
    .route({
      method: 'DELETE',
      path: '/webmasters/v3/sites/{siteUrl}',
      tags: ['sites'],
      description: " Removes a site from the set of the user's Search Console sites.",
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        siteUrl: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
      }),
    ),
  postWebmastersV3SitesSiteUrlSearchAnalyticsQuery: oc
    .route({
      method: 'POST',
      path: '/webmasters/v3/sites/{siteUrl}/searchAnalytics/query',
      tags: ['searchanalytics'],
      description:
        'Query your data with filters and parameters that you define. Returns zero or more rows grouped by the row keys that you define. You must define a date range of one or more days. When date is one of the group by values, any days without data are omitted from the result list. If you need to know which days have data, issue a broad date range query grouped by date for any metric, and see which day rows are returned.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        siteUrl: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        aggregationType: z
          .enum(['AUTO', 'BY_PROPERTY', 'BY_PAGE', 'BY_NEWS_SHOWCASE_PANEL'])
          .meta({
            description:
              '[Optional; Default is \\"auto\\"] How data is aggregated. If aggregated by property, all data for the same property is aggregated; if aggregated by page, all data is aggregated by canonical URI. If you filter or group by page, choose AUTO; otherwise you can aggregate either by property or by page, depending on how you want your data calculated; see the help documentation to learn how data is calculated differently by site versus by page. **Note:** If you group or filter by page, you cannot aggregate by property. If you specify any value other than AUTO, the aggregation type in the result will match the requested type, or if you request an invalid type, you will get an error. The API will never change your aggregation type if the requested type is invalid.',
          })
          .exactOptional(),
        dataState: z
          .enum(['DATA_STATE_UNSPECIFIED', 'FINAL', 'ALL'])
          .meta({
            description:
              'The data state to be fetched, can be full or all, the latter including full and partial data.',
          })
          .exactOptional(),
        dimensionFilterGroups: z
          .array(ApiDimensionFilterGroupSchema)
          .meta({
            description:
              '[Optional] Zero or more filters to apply to the dimension grouping values; for example, \'query contains \\"buy\\"\' to see only data where the query string contains the substring \\"buy\\" (not case-sensitive). You can filter by a dimension without grouping by it.',
          })
          .exactOptional(),
        dimensions: z
          .array(z.enum(['DATE', 'QUERY', 'PAGE', 'COUNTRY', 'DEVICE', 'SEARCH_APPEARANCE']))
          .meta({
            description:
              '[Optional] Zero or more dimensions to group results by. Dimensions are the group-by values in the Search Analytics page. Dimensions are combined to create a unique row key for each row. Results are grouped in the order that you supply these dimensions.',
          })
          .exactOptional(),
        endDate: z
          .string()
          .meta({
            description:
              '[Required] End date of the requested date range, in YYYY-MM-DD format, in PST (UTC - 8:00). Must be greater than or equal to the start date. This value is included in the range.',
          })
          .exactOptional(),
        rowLimit: z
          .int32()
          .meta({
            description:
              '[Optional; Default is 1000] The maximum number of rows to return. Must be a number from 1 to 25,000 (inclusive).',
          })
          .exactOptional(),
        searchType: z
          .enum(['WEB', 'IMAGE', 'VIDEO', 'NEWS', 'DISCOVER', 'GOOGLE_NEWS'])
          .meta({ description: '[Optional; Default is \\"web\\"] The search type to filter for.' })
          .exactOptional(),
        startDate: z
          .string()
          .meta({
            description:
              ' [Required] Start date of the requested date range, in YYYY-MM-DD format, in PST time (UTC - 8:00). Must be less than or equal to the end date. This value is included in the range.',
          })
          .exactOptional(),
        startRow: z
          .int32()
          .meta({
            description:
              '[Optional; Default is 0] Zero-based index of the first row in the response. Must be a non-negative number.',
          })
          .exactOptional(),
        type: z
          .enum(['WEB', 'IMAGE', 'VIDEO', 'NEWS', 'DISCOVER', 'GOOGLE_NEWS'])
          .meta({
            description:
              'Optional. [Optional; Default is \\"web\\"] Type of report: search type, or either Discover or Gnews.',
          })
          .exactOptional(),
      }),
    )
    .output(SearchAnalyticsQueryResponseSchema),
  getWebmastersV3SitesSiteUrlSitemaps: oc
    .route({
      method: 'GET',
      path: '/webmasters/v3/sites/{siteUrl}/sitemaps',
      tags: ['sitemaps'],
      description:
        ' Lists the [sitemaps-entries](/webmaster-tools/v3/sitemaps) submitted for this site, or included in the sitemap index file (if `sitemapIndex` is specified in the request).',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        siteUrl: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        sitemapIndex: z.string().exactOptional(),
      }),
    )
    .output(SitemapsListResponseSchema),
  getWebmastersV3SitesSiteUrlSitemapsFeedpath: oc
    .route({
      method: 'GET',
      path: '/webmasters/v3/sites/{siteUrl}/sitemaps/{feedpath}',
      tags: ['sitemaps'],
      description: 'Retrieves information about a specific sitemap.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        siteUrl: z.string(),
        feedpath: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
      }),
    )
    .output(WmxSitemapSchema),
  putWebmastersV3SitesSiteUrlSitemapsFeedpath: oc
    .route({
      method: 'PUT',
      path: '/webmasters/v3/sites/{siteUrl}/sitemaps/{feedpath}',
      tags: ['sitemaps'],
      description: 'Submits a sitemap for a site.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        siteUrl: z.string(),
        feedpath: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
      }),
    ),
  deleteWebmastersV3SitesSiteUrlSitemapsFeedpath: oc
    .route({
      method: 'DELETE',
      path: '/webmasters/v3/sites/{siteUrl}/sitemaps/{feedpath}',
      tags: ['sitemaps'],
      description:
        'Deletes a sitemap from the Sitemaps report. Does not stop Google from crawling this sitemap or the URLs that were previously crawled in the deleted sitemap.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        siteUrl: z.string(),
        feedpath: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
      }),
    ),
}
