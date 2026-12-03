import { oc } from '@orpc/contract'
import * as z from 'zod'
import {
  GoogleAnalyticsAdminV1betaAccessDateRangeSchema,
  GoogleAnalyticsAdminV1betaAccessDimensionSchema,
  GoogleAnalyticsAdminV1betaAccessFilterExpressionSchema,
  GoogleAnalyticsAdminV1betaAccessMetricSchema,
  GoogleAnalyticsAdminV1betaAccessOrderBySchema,
  GoogleAnalyticsAdminV1betaAccountSchema,
  GoogleAnalyticsAdminV1betaAcknowledgeUserDataCollectionResponseSchema,
  GoogleAnalyticsAdminV1betaConversionEventSchema,
  GoogleAnalyticsAdminV1betaCustomDimensionSchema,
  GoogleAnalyticsAdminV1betaCustomMetricSchema,
  GoogleAnalyticsAdminV1betaDataStreamAndroidAppStreamDataSchema,
  GoogleAnalyticsAdminV1betaDataStreamIosAppStreamDataSchema,
  GoogleAnalyticsAdminV1betaDataStreamSchema,
  GoogleAnalyticsAdminV1betaDataStreamWebStreamDataSchema,
  GoogleAnalyticsAdminV1betaFirebaseLinkSchema,
  GoogleAnalyticsAdminV1betaGoogleAdsLinkSchema,
  GoogleAnalyticsAdminV1betaListAccountSummariesResponseSchema,
  GoogleAnalyticsAdminV1betaListAccountsResponseSchema,
  GoogleAnalyticsAdminV1betaListConversionEventsResponseSchema,
  GoogleAnalyticsAdminV1betaListCustomDimensionsResponseSchema,
  GoogleAnalyticsAdminV1betaListCustomMetricsResponseSchema,
  GoogleAnalyticsAdminV1betaListDataStreamsResponseSchema,
  GoogleAnalyticsAdminV1betaListFirebaseLinksResponseSchema,
  GoogleAnalyticsAdminV1betaListGoogleAdsLinksResponseSchema,
  GoogleAnalyticsAdminV1betaListMeasurementProtocolSecretsResponseSchema,
  GoogleAnalyticsAdminV1betaListPropertiesResponseSchema,
  GoogleAnalyticsAdminV1betaMeasurementProtocolSecretSchema,
  GoogleAnalyticsAdminV1betaPropertySchema,
  GoogleAnalyticsAdminV1betaProvisionAccountTicketResponseSchema,
  GoogleAnalyticsAdminV1betaRunAccessReportResponseSchema,
  GoogleAnalyticsAdminV1betaSearchChangeHistoryEventsResponseSchema,
  GoogleProtobufEmptySchema,
} from './components'

export const contract = {
  getV1betaAccountSummaries: oc
    .route({
      method: 'GET',
      path: '/v1beta/accountSummaries',
      tags: ['accountSummaries'],
      description: 'Returns summaries of all accounts accessible by the caller.',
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
        pageSize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        pageToken: z.string().exactOptional(),
      }),
    )
    .output(GoogleAnalyticsAdminV1betaListAccountSummariesResponseSchema),
  getV1betaAccounts: oc
    .route({
      method: 'GET',
      path: '/v1beta/accounts',
      tags: ['accounts'],
      description:
        'Returns all accounts accessible by the caller. Note that these accounts might not currently have GA4 properties. Soft-deleted (ie: "trashed") accounts are excluded by default. Returns an empty list if no relevant accounts are found.',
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
        pageSize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        pageToken: z.string().exactOptional(),
        showDeleted: z.stringbool().exactOptional(),
      }),
    )
    .output(GoogleAnalyticsAdminV1betaListAccountsResponseSchema),
  postV1betaAccountsProvisionAccountTicket: oc
    .route({
      method: 'POST',
      path: '/v1beta/accounts:provisionAccountTicket',
      tags: ['accounts'],
      description: 'Requests a ticket for creating an account.',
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
        account: GoogleAnalyticsAdminV1betaAccountSchema.exactOptional(),
        redirectUri: z
          .string()
          .meta({
            description:
              'Redirect URI where the user will be sent after accepting Terms of Service. Must be configured in Cloud Console as a Redirect URI.',
          })
          .exactOptional(),
      }),
    )
    .output(GoogleAnalyticsAdminV1betaProvisionAccountTicketResponseSchema),
  getV1betaProperties: oc
    .route({
      method: 'GET',
      path: '/v1beta/properties',
      tags: ['properties'],
      description:
        'Returns child Properties under the specified parent Account. Only "GA4" properties will be returned. Properties will be excluded if the caller does not have access. Soft-deleted (ie: "trashed") properties are excluded by default. Returns an empty list if no relevant properties are found.',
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
        filter: z.string().exactOptional(),
        pageSize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        pageToken: z.string().exactOptional(),
        showDeleted: z.stringbool().exactOptional(),
      }),
    )
    .output(GoogleAnalyticsAdminV1betaListPropertiesResponseSchema),
  postV1betaProperties: oc
    .route({
      method: 'POST',
      path: '/v1beta/properties',
      tags: ['properties'],
      description: 'Creates an "GA4" property with the specified location and attributes.',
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
        account: z
          .string()
          .meta({
            description:
              'Immutable. The resource name of the parent account Format: accounts/{account_id} Example: "accounts/123"',
          })
          .exactOptional(),
        createTime: z
          .string()
          .meta({
            description: 'Output only. Time when the entity was originally created.',
            readOnly: true,
          })
          .exactOptional(),
        currencyCode: z
          .string()
          .meta({
            description:
              'The currency type used in reports involving monetary values. Format: https://en.wikipedia.org/wiki/ISO_4217 Examples: "USD", "EUR", "JPY"',
          })
          .exactOptional(),
        deleteTime: z
          .string()
          .meta({
            description:
              'Output only. If set, the time at which this property was trashed. If not set, then this property is not currently in the trash can.',
            readOnly: true,
          })
          .exactOptional(),
        displayName: z
          .string()
          .meta({
            description:
              'Required. Human-readable display name for this property. The max allowed display name length is 100 UTF-16 code units.',
          })
          .exactOptional(),
        expireTime: z
          .string()
          .meta({
            description:
              'Output only. If set, the time at which this trashed property will be permanently deleted. If not set, then this property is not currently in the trash can and is not slated to be deleted.',
            readOnly: true,
          })
          .exactOptional(),
        industryCategory: z
          .enum([
            'INDUSTRY_CATEGORY_UNSPECIFIED',
            'AUTOMOTIVE',
            'BUSINESS_AND_INDUSTRIAL_MARKETS',
            'FINANCE',
            'HEALTHCARE',
            'TECHNOLOGY',
            'TRAVEL',
            'OTHER',
            'ARTS_AND_ENTERTAINMENT',
            'BEAUTY_AND_FITNESS',
            'BOOKS_AND_LITERATURE',
            'FOOD_AND_DRINK',
            'GAMES',
            'HOBBIES_AND_LEISURE',
            'HOME_AND_GARDEN',
            'INTERNET_AND_TELECOM',
            'LAW_AND_GOVERNMENT',
            'NEWS',
            'ONLINE_COMMUNITIES',
            'PEOPLE_AND_SOCIETY',
            'PETS_AND_ANIMALS',
            'REAL_ESTATE',
            'REFERENCE',
            'SCIENCE',
            'SPORTS',
            'JOBS_AND_EDUCATION',
            'SHOPPING',
          ])
          .meta({
            description:
              'Industry associated with this property Example: AUTOMOTIVE, FOOD_AND_DRINK',
          })
          .exactOptional(),
        name: z
          .string()
          .meta({
            description:
              'Output only. Resource name of this property. Format: properties/{property_id} Example: "properties/1000"',
            readOnly: true,
          })
          .exactOptional(),
        parent: z
          .string()
          .meta({
            description:
              'Immutable. Resource name of this property\'s logical parent. Note: The Property-Moving UI can be used to change the parent. Format: accounts/{account}, properties/{property} Example: "accounts/100", "properties/101"',
          })
          .exactOptional(),
        propertyType: z
          .enum([
            'PROPERTY_TYPE_UNSPECIFIED',
            'PROPERTY_TYPE_ORDINARY',
            'PROPERTY_TYPE_SUBPROPERTY',
            'PROPERTY_TYPE_ROLLUP',
          ])
          .meta({
            description:
              'Immutable. The property type for this Property resource. When creating a property, if the type is "PROPERTY_TYPE_UNSPECIFIED", then "ORDINARY_PROPERTY" will be implied. "SUBPROPERTY" and "ROLLUP_PROPERTY" types cannot yet be created with the Google Analytics Admin API.',
          })
          .exactOptional(),
        serviceLevel: z
          .enum(['SERVICE_LEVEL_UNSPECIFIED', 'GOOGLE_ANALYTICS_STANDARD', 'GOOGLE_ANALYTICS_360'])
          .meta({
            description:
              'Output only. The Google Analytics service level that applies to this property.',
            readOnly: true,
          })
          .exactOptional(),
        timeZone: z
          .string()
          .meta({
            description:
              'Required. Reporting Time Zone, used as the day boundary for reports, regardless of where the data originates. If the time zone honors DST, Analytics will automatically adjust for the changes. NOTE: Changing the time zone only affects data going forward, and is not applied retroactively. Format: https://www.iana.org/time-zones Example: "America/Los_Angeles"',
          })
          .exactOptional(),
        updateTime: z
          .string()
          .meta({
            description: 'Output only. Time when entity payload fields were last updated.',
            readOnly: true,
          })
          .exactOptional(),
      }),
    )
    .output(GoogleAnalyticsAdminV1betaPropertySchema),
  postV1betaAccountSearchChangeHistoryEvents: oc
    .route({
      method: 'POST',
      path: '/v1beta/{account}:searchChangeHistoryEvents',
      tags: ['accounts'],
      description:
        'Searches through all changes to an account or its children given the specified set of filters.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        account: z.string(),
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
        action: z
          .array(z.enum(['ACTION_TYPE_UNSPECIFIED', 'CREATED', 'UPDATED', 'DELETED']))
          .meta({
            description:
              'Optional. If set, only return changes that match one or more of these types of actions.',
          })
          .exactOptional(),
        actorEmail: z
          .array(z.string())
          .meta({
            description:
              'Optional. If set, only return changes if they are made by a user in this list.',
          })
          .exactOptional(),
        earliestChangeTime: z
          .string()
          .meta({
            description: 'Optional. If set, only return changes made after this time (inclusive).',
          })
          .exactOptional(),
        latestChangeTime: z
          .string()
          .meta({
            description: 'Optional. If set, only return changes made before this time (inclusive).',
          })
          .exactOptional(),
        pageSize: z
          .int32()
          .meta({
            description:
              'Optional. The maximum number of ChangeHistoryEvent items to return. The service may return fewer than this value, even if there are additional pages. If unspecified, at most 50 items will be returned. The maximum value is 200 (higher values will be coerced to the maximum).',
          })
          .exactOptional(),
        pageToken: z
          .string()
          .meta({
            description:
              'Optional. A page token, received from a previous `SearchChangeHistoryEvents` call. Provide this to retrieve the subsequent page. When paginating, all other parameters provided to `SearchChangeHistoryEvents` must match the call that provided the page token.',
          })
          .exactOptional(),
        property: z
          .string()
          .meta({
            description:
              'Optional. Resource name for a child property. If set, only return changes made to this property or its child resources.',
          })
          .exactOptional(),
        resourceType: z
          .array(
            z.enum([
              'CHANGE_HISTORY_RESOURCE_TYPE_UNSPECIFIED',
              'ACCOUNT',
              'PROPERTY',
              'FIREBASE_LINK',
              'GOOGLE_ADS_LINK',
              'GOOGLE_SIGNALS_SETTINGS',
              'CONVERSION_EVENT',
              'MEASUREMENT_PROTOCOL_SECRET',
              'DATA_RETENTION_SETTINGS',
              'DISPLAY_VIDEO_360_ADVERTISER_LINK',
              'DISPLAY_VIDEO_360_ADVERTISER_LINK_PROPOSAL',
              'DATA_STREAM',
              'ATTRIBUTION_SETTINGS',
            ]),
          )
          .meta({
            description:
              'Optional. If set, only return changes if they are for a resource that matches at least one of these types.',
          })
          .exactOptional(),
      }),
    )
    .output(GoogleAnalyticsAdminV1betaSearchChangeHistoryEventsResponseSchema),
  postV1betaEntityRunAccessReport: oc
    .route({
      method: 'POST',
      path: '/v1beta/{entity}:runAccessReport',
      tags: ['properties'],
      description:
        "Returns a customized report of data access records. The report provides records of each time a user reads Google Analytics reporting data. Access records are retained for up to 2 years. Data Access Reports can be requested for a property. The property must be in Google Analytics 360. This method is only available to Administrators. These data access records include GA4 UI Reporting, GA4 UI Explorations, GA4 Data API, and other products like Firebase & Admob that can retrieve data from Google Analytics through a linkage. These records don't include property configuration changes like adding a stream or changing a property's time zone. For configuration change history, see [searchChangeHistoryEvents](https://developers.google.com/analytics/devguides/config/admin/v1/rest/v1alpha/accounts/searchChangeHistoryEvents).",
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        entity: z.string(),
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
        dateRanges: z
          .array(GoogleAnalyticsAdminV1betaAccessDateRangeSchema)
          .meta({
            description:
              'Date ranges of access records to read. If multiple date ranges are requested, each response row will contain a zero based date range index. If two date ranges overlap, the access records for the overlapping days is included in the response rows for both date ranges. Requests are allowed up to 2 date ranges.',
          })
          .exactOptional(),
        dimensionFilter: GoogleAnalyticsAdminV1betaAccessFilterExpressionSchema.exactOptional(),
        dimensions: z
          .array(GoogleAnalyticsAdminV1betaAccessDimensionSchema)
          .meta({
            description:
              'The dimensions requested and displayed in the response. Requests are allowed up to 9 dimensions.',
          })
          .exactOptional(),
        limit: z
          .string()
          .meta({
            description:
              "The number of rows to return. If unspecified, 10,000 rows are returned. The API returns a maximum of 100,000 rows per request, no matter how many you ask for. `limit` must be positive. The API may return fewer rows than the requested `limit`, if there aren't as many remaining rows as the `limit`. For instance, there are fewer than 300 possible values for the dimension `country`, so when reporting on only `country`, you can't get more than 300 rows, even if you set `limit` to a higher value. To learn more about this pagination parameter, see [Pagination](https://developers.google.com/analytics/devguides/reporting/data/v1/basics#pagination).",
          })
          .exactOptional(),
        metricFilter: GoogleAnalyticsAdminV1betaAccessFilterExpressionSchema.exactOptional(),
        metrics: z
          .array(GoogleAnalyticsAdminV1betaAccessMetricSchema)
          .meta({
            description:
              'The metrics requested and displayed in the response. Requests are allowed up to 10 metrics.',
          })
          .exactOptional(),
        offset: z
          .string()
          .meta({
            description:
              'The row count of the start row. The first row is counted as row 0. If offset is unspecified, it is treated as 0. If offset is zero, then this method will return the first page of results with `limit` entries. To learn more about this pagination parameter, see [Pagination](https://developers.google.com/analytics/devguides/reporting/data/v1/basics#pagination).',
          })
          .exactOptional(),
        orderBys: z
          .array(GoogleAnalyticsAdminV1betaAccessOrderBySchema)
          .meta({ description: 'Specifies how rows are ordered in the response.' })
          .exactOptional(),
        returnEntityQuota: z
          .boolean()
          .meta({
            description:
              "Toggles whether to return the current state of this Analytics Property's quota. Quota is returned in [AccessQuota](#AccessQuota). For account-level requests, this field must be false.",
          })
          .exactOptional(),
        timeZone: z
          .string()
          .meta({
            description:
              'This request\'s time zone if specified. If unspecified, the property\'s time zone is used. The request\'s time zone is used to interpret the start & end dates of the report. Formatted as strings from the IANA Time Zone database (https://www.iana.org/time-zones); for example "America/New_York" or "Asia/Tokyo".',
          })
          .exactOptional(),
      }),
    )
    .output(GoogleAnalyticsAdminV1betaRunAccessReportResponseSchema),
  getV1betaName: oc
    .route({
      method: 'GET',
      path: '/v1beta/{name}',
      tags: ['properties'],
      description: 'Lookup for a single "GA4" MeasurementProtocolSecret.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        name: z.string(),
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
    .output(GoogleAnalyticsAdminV1betaMeasurementProtocolSecretSchema),
  deleteV1betaName: oc
    .route({
      method: 'DELETE',
      path: '/v1beta/{name}',
      tags: ['properties'],
      description: 'Deletes a GoogleAdsLink on a property',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        name: z.string(),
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
    .output(GoogleProtobufEmptySchema),
  patchV1betaName: oc
    .route({
      method: 'PATCH',
      path: '/v1beta/{name}',
      tags: ['properties'],
      description: 'Updates a GoogleAdsLink on a property',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        name: z.string(),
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
        updateMask: z.string().exactOptional(),
        adsPersonalizationEnabled: z
          .boolean()
          .meta({
            description:
              'Enable personalized advertising features with this integration. Automatically publish my Google Analytics audience lists and Google Analytics remarketing events/parameters to the linked Google Ads account. If this field is not set on create/update, it will be defaulted to true.',
          })
          .exactOptional(),
        canManageClients: z
          .boolean()
          .meta({
            description: 'Output only. If true, this link is for a Google Ads manager account.',
            readOnly: true,
          })
          .exactOptional(),
        createTime: z
          .string()
          .meta({
            description: 'Output only. Time when this link was originally created.',
            readOnly: true,
          })
          .exactOptional(),
        creatorEmailAddress: z
          .string()
          .meta({
            description:
              "Output only. Email address of the user that created the link. An empty string will be returned if the email address can't be retrieved.",
            readOnly: true,
          })
          .exactOptional(),
        customerId: z
          .string()
          .meta({ description: 'Immutable. Google Ads customer ID.' })
          .exactOptional(),
        updateTime: z
          .string()
          .meta({
            description: 'Output only. Time when this link was last updated.',
            readOnly: true,
          })
          .exactOptional(),
      }),
    )
    .output(GoogleAnalyticsAdminV1betaGoogleAdsLinkSchema),
  postV1betaNameArchive: oc
    .route({
      method: 'POST',
      path: '/v1beta/{name}:archive',
      tags: ['properties'],
      description: 'Archives a CustomMetric on a property.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        name: z.string(),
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
    .output(GoogleProtobufEmptySchema),
  getV1betaParentConversionEvents: oc
    .route({
      method: 'GET',
      path: '/v1beta/{parent}/conversionEvents',
      tags: ['properties'],
      description:
        'Returns a list of conversion events in the specified parent property. Returns an empty list if no conversion events are found.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        parent: z.string(),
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
        pageSize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        pageToken: z.string().exactOptional(),
      }),
    )
    .output(GoogleAnalyticsAdminV1betaListConversionEventsResponseSchema),
  postV1betaParentConversionEvents: oc
    .route({
      method: 'POST',
      path: '/v1beta/{parent}/conversionEvents',
      tags: ['properties'],
      description: 'Creates a conversion event with the specified attributes.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        parent: z.string(),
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
        createTime: z
          .string()
          .meta({
            description:
              'Output only. Time when this conversion event was created in the property.',
            readOnly: true,
          })
          .exactOptional(),
        custom: z
          .boolean()
          .meta({
            description:
              'Output only. If set to true, this conversion event refers to a custom event. If set to false, this conversion event refers to a default event in GA. Default events typically have special meaning in GA. Default events are usually created for you by the GA system, but in some cases can be created by property admins. Custom events count towards the maximum number of custom conversion events that may be created per property.',
            readOnly: true,
          })
          .exactOptional(),
        deletable: z
          .boolean()
          .meta({
            description:
              'Output only. If set, this event can currently be deleted with DeleteConversionEvent.',
            readOnly: true,
          })
          .exactOptional(),
        eventName: z
          .string()
          .meta({
            description:
              "Immutable. The event name for this conversion event. Examples: 'click', 'purchase'",
          })
          .exactOptional(),
        name: z
          .string()
          .meta({
            description:
              'Output only. Resource name of this conversion event. Format: properties/{property}/conversionEvents/{conversion_event}',
            readOnly: true,
          })
          .exactOptional(),
      }),
    )
    .output(GoogleAnalyticsAdminV1betaConversionEventSchema),
  getV1betaParentCustomDimensions: oc
    .route({
      method: 'GET',
      path: '/v1beta/{parent}/customDimensions',
      tags: ['properties'],
      description: 'Lists CustomDimensions on a property.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        parent: z.string(),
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
        pageSize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        pageToken: z.string().exactOptional(),
      }),
    )
    .output(GoogleAnalyticsAdminV1betaListCustomDimensionsResponseSchema),
  postV1betaParentCustomDimensions: oc
    .route({
      method: 'POST',
      path: '/v1beta/{parent}/customDimensions',
      tags: ['properties'],
      description: 'Creates a CustomDimension.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        parent: z.string(),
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
        description: z
          .string()
          .meta({
            description:
              'Optional. Description for this custom dimension. Max length of 150 characters.',
          })
          .exactOptional(),
        disallowAdsPersonalization: z
          .boolean()
          .meta({
            description:
              'Optional. If set to true, sets this dimension as NPA and excludes it from ads personalization. This is currently only supported by user-scoped custom dimensions.',
          })
          .exactOptional(),
        displayName: z
          .string()
          .meta({
            description:
              'Required. Display name for this custom dimension as shown in the Analytics UI. Max length of 82 characters, alphanumeric plus space and underscore starting with a letter. Legacy system-generated display names may contain square brackets, but updates to this field will never permit square brackets.',
          })
          .exactOptional(),
        name: z
          .string()
          .meta({
            description:
              'Output only. Resource name for this CustomDimension resource. Format: properties/{property}/customDimensions/{customDimension}',
            readOnly: true,
          })
          .exactOptional(),
        parameterName: z
          .string()
          .meta({
            description:
              'Required. Immutable. Tagging parameter name for this custom dimension. If this is a user-scoped dimension, then this is the user property name. If this is an event-scoped dimension, then this is the event parameter name. If this is an item-scoped dimension, then this is the parameter name found in the eCommerce items array. May only contain alphanumeric and underscore characters, starting with a letter. Max length of 24 characters for user-scoped dimensions, 40 characters for event-scoped dimensions.',
          })
          .exactOptional(),
        scope: z
          .enum(['DIMENSION_SCOPE_UNSPECIFIED', 'EVENT', 'USER', 'ITEM'])
          .meta({ description: 'Required. Immutable. The scope of this dimension.' })
          .exactOptional(),
      }),
    )
    .output(GoogleAnalyticsAdminV1betaCustomDimensionSchema),
  getV1betaParentCustomMetrics: oc
    .route({
      method: 'GET',
      path: '/v1beta/{parent}/customMetrics',
      tags: ['properties'],
      description: 'Lists CustomMetrics on a property.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        parent: z.string(),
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
        pageSize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        pageToken: z.string().exactOptional(),
      }),
    )
    .output(GoogleAnalyticsAdminV1betaListCustomMetricsResponseSchema),
  postV1betaParentCustomMetrics: oc
    .route({
      method: 'POST',
      path: '/v1beta/{parent}/customMetrics',
      tags: ['properties'],
      description: 'Creates a CustomMetric.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        parent: z.string(),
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
        description: z
          .string()
          .meta({
            description:
              'Optional. Description for this custom dimension. Max length of 150 characters.',
          })
          .exactOptional(),
        displayName: z
          .string()
          .meta({
            description:
              'Required. Display name for this custom metric as shown in the Analytics UI. Max length of 82 characters, alphanumeric plus space and underscore starting with a letter. Legacy system-generated display names may contain square brackets, but updates to this field will never permit square brackets.',
          })
          .exactOptional(),
        measurementUnit: z
          .enum([
            'MEASUREMENT_UNIT_UNSPECIFIED',
            'STANDARD',
            'CURRENCY',
            'FEET',
            'METERS',
            'KILOMETERS',
            'MILES',
            'MILLISECONDS',
            'SECONDS',
            'MINUTES',
            'HOURS',
          ])
          .meta({ description: "Required. The type for the custom metric's value." })
          .exactOptional(),
        name: z
          .string()
          .meta({
            description:
              'Output only. Resource name for this CustomMetric resource. Format: properties/{property}/customMetrics/{customMetric}',
            readOnly: true,
          })
          .exactOptional(),
        parameterName: z
          .string()
          .meta({
            description:
              'Required. Immutable. Tagging name for this custom metric. If this is an event-scoped metric, then this is the event parameter name. May only contain alphanumeric and underscore charactes, starting with a letter. Max length of 40 characters for event-scoped metrics.',
          })
          .exactOptional(),
        restrictedMetricType: z
          .array(z.enum(['RESTRICTED_METRIC_TYPE_UNSPECIFIED', 'COST_DATA', 'REVENUE_DATA']))
          .meta({
            description:
              'Optional. Types of restricted data that this metric may contain. Required for metrics with CURRENCY measurement unit. Must be empty for metrics with a non-CURRENCY measurement unit.',
          })
          .exactOptional(),
        scope: z
          .enum(['METRIC_SCOPE_UNSPECIFIED', 'EVENT'])
          .meta({ description: 'Required. Immutable. The scope of this custom metric.' })
          .exactOptional(),
      }),
    )
    .output(GoogleAnalyticsAdminV1betaCustomMetricSchema),
  getV1betaParentDataStreams: oc
    .route({
      method: 'GET',
      path: '/v1beta/{parent}/dataStreams',
      tags: ['properties'],
      description: 'Lists DataStreams on a property.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        parent: z.string(),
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
        pageSize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        pageToken: z.string().exactOptional(),
      }),
    )
    .output(GoogleAnalyticsAdminV1betaListDataStreamsResponseSchema),
  postV1betaParentDataStreams: oc
    .route({
      method: 'POST',
      path: '/v1beta/{parent}/dataStreams',
      tags: ['properties'],
      description: 'Creates a DataStream.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        parent: z.string(),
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
        androidAppStreamData:
          GoogleAnalyticsAdminV1betaDataStreamAndroidAppStreamDataSchema.exactOptional(),
        createTime: z
          .string()
          .meta({
            description: 'Output only. Time when this stream was originally created.',
            readOnly: true,
          })
          .exactOptional(),
        displayName: z
          .string()
          .meta({
            description:
              'Human-readable display name for the Data Stream. Required for web data streams. The max allowed display name length is 255 UTF-16 code units.',
          })
          .exactOptional(),
        iosAppStreamData:
          GoogleAnalyticsAdminV1betaDataStreamIosAppStreamDataSchema.exactOptional(),
        name: z
          .string()
          .meta({
            description:
              'Output only. Resource name of this Data Stream. Format: properties/{property_id}/dataStreams/{stream_id} Example: "properties/1000/dataStreams/2000"',
            readOnly: true,
          })
          .exactOptional(),
        type: z
          .enum([
            'DATA_STREAM_TYPE_UNSPECIFIED',
            'WEB_DATA_STREAM',
            'ANDROID_APP_DATA_STREAM',
            'IOS_APP_DATA_STREAM',
          ])
          .meta({ description: 'Required. Immutable. The type of this DataStream resource.' })
          .exactOptional(),
        updateTime: z
          .string()
          .meta({
            description: 'Output only. Time when stream payload fields were last updated.',
            readOnly: true,
          })
          .exactOptional(),
        webStreamData: GoogleAnalyticsAdminV1betaDataStreamWebStreamDataSchema.exactOptional(),
      }),
    )
    .output(GoogleAnalyticsAdminV1betaDataStreamSchema),
  getV1betaParentFirebaseLinks: oc
    .route({
      method: 'GET',
      path: '/v1beta/{parent}/firebaseLinks',
      tags: ['properties'],
      description:
        'Lists FirebaseLinks on a property. Properties can have at most one FirebaseLink.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        parent: z.string(),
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
        pageSize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        pageToken: z.string().exactOptional(),
      }),
    )
    .output(GoogleAnalyticsAdminV1betaListFirebaseLinksResponseSchema),
  postV1betaParentFirebaseLinks: oc
    .route({
      method: 'POST',
      path: '/v1beta/{parent}/firebaseLinks',
      tags: ['properties'],
      description: 'Creates a FirebaseLink. Properties can have at most one FirebaseLink.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        parent: z.string(),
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
        createTime: z
          .string()
          .meta({
            description: 'Output only. Time when this FirebaseLink was originally created.',
            readOnly: true,
          })
          .exactOptional(),
        name: z
          .string()
          .meta({
            description: 'Output only. Example format: properties/1234/firebaseLinks/5678',
            readOnly: true,
          })
          .exactOptional(),
        project: z
          .string()
          .meta({
            description:
              "Immutable. Firebase project resource name. When creating a FirebaseLink, you may provide this resource name using either a project number or project ID. Once this resource has been created, returned FirebaseLinks will always have a project_name that contains a project number. Format: 'projects/{project number}' Example: 'projects/1234'",
          })
          .exactOptional(),
      }),
    )
    .output(GoogleAnalyticsAdminV1betaFirebaseLinkSchema),
  getV1betaParentGoogleAdsLinks: oc
    .route({
      method: 'GET',
      path: '/v1beta/{parent}/googleAdsLinks',
      tags: ['properties'],
      description: 'Lists GoogleAdsLinks on a property.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        parent: z.string(),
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
        pageSize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        pageToken: z.string().exactOptional(),
      }),
    )
    .output(GoogleAnalyticsAdminV1betaListGoogleAdsLinksResponseSchema),
  postV1betaParentGoogleAdsLinks: oc
    .route({
      method: 'POST',
      path: '/v1beta/{parent}/googleAdsLinks',
      tags: ['properties'],
      description: 'Creates a GoogleAdsLink.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        parent: z.string(),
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
        adsPersonalizationEnabled: z
          .boolean()
          .meta({
            description:
              'Enable personalized advertising features with this integration. Automatically publish my Google Analytics audience lists and Google Analytics remarketing events/parameters to the linked Google Ads account. If this field is not set on create/update, it will be defaulted to true.',
          })
          .exactOptional(),
        canManageClients: z
          .boolean()
          .meta({
            description: 'Output only. If true, this link is for a Google Ads manager account.',
            readOnly: true,
          })
          .exactOptional(),
        createTime: z
          .string()
          .meta({
            description: 'Output only. Time when this link was originally created.',
            readOnly: true,
          })
          .exactOptional(),
        creatorEmailAddress: z
          .string()
          .meta({
            description:
              "Output only. Email address of the user that created the link. An empty string will be returned if the email address can't be retrieved.",
            readOnly: true,
          })
          .exactOptional(),
        customerId: z
          .string()
          .meta({ description: 'Immutable. Google Ads customer ID.' })
          .exactOptional(),
        name: z
          .string()
          .meta({
            description:
              'Output only. Format: properties/{propertyId}/googleAdsLinks/{googleAdsLinkId} Note: googleAdsLinkId is not the Google Ads customer ID.',
            readOnly: true,
          })
          .exactOptional(),
        updateTime: z
          .string()
          .meta({
            description: 'Output only. Time when this link was last updated.',
            readOnly: true,
          })
          .exactOptional(),
      }),
    )
    .output(GoogleAnalyticsAdminV1betaGoogleAdsLinkSchema),
  getV1betaParentMeasurementProtocolSecrets: oc
    .route({
      method: 'GET',
      path: '/v1beta/{parent}/measurementProtocolSecrets',
      tags: ['properties'],
      description: 'Returns child MeasurementProtocolSecrets under the specified parent Property.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        parent: z.string(),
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
        pageSize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        pageToken: z.string().exactOptional(),
      }),
    )
    .output(GoogleAnalyticsAdminV1betaListMeasurementProtocolSecretsResponseSchema),
  postV1betaParentMeasurementProtocolSecrets: oc
    .route({
      method: 'POST',
      path: '/v1beta/{parent}/measurementProtocolSecrets',
      tags: ['properties'],
      description: 'Creates a measurement protocol secret.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        parent: z.string(),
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
        displayName: z
          .string()
          .meta({ description: 'Required. Human-readable display name for this secret.' })
          .exactOptional(),
        name: z
          .string()
          .meta({
            description:
              'Output only. Resource name of this secret. This secret may be a child of any type of stream. Format: properties/{property}/dataStreams/{dataStream}/measurementProtocolSecrets/{measurementProtocolSecret}',
            readOnly: true,
          })
          .exactOptional(),
        secretValue: z
          .string()
          .meta({
            description:
              "Output only. The measurement protocol secret value. Pass this value to the api_secret field of the Measurement Protocol API when sending hits to this secret's parent property.",
            readOnly: true,
          })
          .exactOptional(),
      }),
    )
    .output(GoogleAnalyticsAdminV1betaMeasurementProtocolSecretSchema),
  postV1betaPropertyAcknowledgeUserDataCollection: oc
    .route({
      method: 'POST',
      path: '/v1beta/{property}:acknowledgeUserDataCollection',
      tags: ['properties'],
      description:
        'Acknowledges the terms of user data collection for the specified property. This acknowledgement must be completed (either in the Google Analytics UI or through this API) before MeasurementProtocolSecret resources may be created.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        property: z.string(),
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
        acknowledgement: z
          .string()
          .meta({
            description:
              'Required. An acknowledgement that the caller of this method understands the terms of user data collection. This field must contain the exact value: "I acknowledge that I have the necessary privacy disclosures and rights from my end users for the collection and processing of their data, including the association of such data with the visitation information Google Analytics collects from my site and/or app property."',
          })
          .exactOptional(),
      }),
    )
    .output(GoogleAnalyticsAdminV1betaAcknowledgeUserDataCollectionResponseSchema),
}
