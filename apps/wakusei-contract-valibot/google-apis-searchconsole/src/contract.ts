import { oc } from '@orpc/contract'
import * as v from 'valibot'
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
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        inspectionUrl: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Required. URL to inspect. Must be under the property specified in "site_url".',
            ),
          ),
        ),
        languageCode: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Optional. An [IETF BCP-47](https://en.wikipedia.org/wiki/IETF_language_tag) language code representing the requested language for translated issue messages, e.g. "en-US", "or "de-CH". Default value is "en-US".',
            ),
          ),
        ),
        siteUrl: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Required. The URL of the property as defined in Search Console. **Examples:** `http://www.example.com/` for a URL-prefix property, or `sc-domain:example.com` for a Domain property.',
            ),
          ),
        ),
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
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        requestScreenshot: v.optional(
          v.pipe(
            v.boolean(),
            v.description('Whether or not screenshot is requested. Default is false.'),
          ),
        ),
        url: v.optional(v.pipe(v.string(), v.description('URL for inspection.'))),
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
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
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
      v.object({
        siteUrl: v.string(),
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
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
      v.object({
        siteUrl: v.string(),
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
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
      v.object({
        siteUrl: v.string(),
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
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
      v.object({
        siteUrl: v.string(),
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        aggregationType: v.optional(
          v.pipe(
            v.picklist(['AUTO', 'BY_PROPERTY', 'BY_PAGE', 'BY_NEWS_SHOWCASE_PANEL']),
            v.description(
              '[Optional; Default is \\"auto\\"] How data is aggregated. If aggregated by property, all data for the same property is aggregated; if aggregated by page, all data is aggregated by canonical URI. If you filter or group by page, choose AUTO; otherwise you can aggregate either by property or by page, depending on how you want your data calculated; see the help documentation to learn how data is calculated differently by site versus by page. **Note:** If you group or filter by page, you cannot aggregate by property. If you specify any value other than AUTO, the aggregation type in the result will match the requested type, or if you request an invalid type, you will get an error. The API will never change your aggregation type if the requested type is invalid.',
            ),
          ),
        ),
        dataState: v.optional(
          v.pipe(
            v.picklist(['DATA_STATE_UNSPECIFIED', 'FINAL', 'ALL']),
            v.description(
              'The data state to be fetched, can be full or all, the latter including full and partial data.',
            ),
          ),
        ),
        dimensionFilterGroups: v.optional(
          v.pipe(
            v.array(ApiDimensionFilterGroupSchema),
            v.description(
              '[Optional] Zero or more filters to apply to the dimension grouping values; for example, \'query contains \\"buy\\"\' to see only data where the query string contains the substring \\"buy\\" (not case-sensitive). You can filter by a dimension without grouping by it.',
            ),
          ),
        ),
        dimensions: v.optional(
          v.pipe(
            v.array(
              v.picklist(['DATE', 'QUERY', 'PAGE', 'COUNTRY', 'DEVICE', 'SEARCH_APPEARANCE']),
            ),
            v.description(
              '[Optional] Zero or more dimensions to group results by. Dimensions are the group-by values in the Search Analytics page. Dimensions are combined to create a unique row key for each row. Results are grouped in the order that you supply these dimensions.',
            ),
          ),
        ),
        endDate: v.optional(
          v.pipe(
            v.string(),
            v.description(
              '[Required] End date of the requested date range, in YYYY-MM-DD format, in PST (UTC - 8:00). Must be greater than or equal to the start date. This value is included in the range.',
            ),
          ),
        ),
        rowLimit: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            v.description(
              '[Optional; Default is 1000] The maximum number of rows to return. Must be a number from 1 to 25,000 (inclusive).',
            ),
          ),
        ),
        searchType: v.optional(
          v.pipe(
            v.picklist(['WEB', 'IMAGE', 'VIDEO', 'NEWS', 'DISCOVER', 'GOOGLE_NEWS']),
            v.description('[Optional; Default is \\"web\\"] The search type to filter for.'),
          ),
        ),
        startDate: v.optional(
          v.pipe(
            v.string(),
            v.description(
              ' [Required] Start date of the requested date range, in YYYY-MM-DD format, in PST time (UTC - 8:00). Must be less than or equal to the end date. This value is included in the range.',
            ),
          ),
        ),
        startRow: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            v.description(
              '[Optional; Default is 0] Zero-based index of the first row in the response. Must be a non-negative number.',
            ),
          ),
        ),
        type: v.optional(
          v.pipe(
            v.picklist(['WEB', 'IMAGE', 'VIDEO', 'NEWS', 'DISCOVER', 'GOOGLE_NEWS']),
            v.description(
              'Optional. [Optional; Default is \\"web\\"] Type of report: search type, or either Discover or Gnews.',
            ),
          ),
        ),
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
      v.object({
        siteUrl: v.string(),
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        sitemapIndex: v.optional(v.string()),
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
      v.object({
        siteUrl: v.string(),
        feedpath: v.string(),
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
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
      v.object({
        siteUrl: v.string(),
        feedpath: v.string(),
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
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
      v.object({
        siteUrl: v.string(),
        feedpath: v.string(),
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
      }),
    ),
}
