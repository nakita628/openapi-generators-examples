import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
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
} from '../components'

const t = initTRPC.create()

export const v1betaRouter = t.router({
  getV1betaAccountSummaries: t.procedure
    .input(
      v.partial(
        v.object({
          '$.xgafv': v.picklist(['1', '2']),
          access_token: v.string(),
          alt: v.picklist(['json', 'media', 'proto']),
          callback: v.string(),
          fields: v.string(),
          key: v.string(),
          oauth_token: v.string(),
          prettyPrint: v.boolean(),
          quotaUser: v.string(),
          upload_protocol: v.string(),
          uploadType: v.string(),
          pageSize: v.pipe(v.number(), v.integer()),
          pageToken: v.string(),
        }),
      ),
    )
    .output(GoogleAnalyticsAdminV1betaListAccountSummariesResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1betaAccounts: t.procedure
    .input(
      v.partial(
        v.object({
          '$.xgafv': v.picklist(['1', '2']),
          access_token: v.string(),
          alt: v.picklist(['json', 'media', 'proto']),
          callback: v.string(),
          fields: v.string(),
          key: v.string(),
          oauth_token: v.string(),
          prettyPrint: v.boolean(),
          quotaUser: v.string(),
          upload_protocol: v.string(),
          uploadType: v.string(),
          pageSize: v.pipe(v.number(), v.integer()),
          pageToken: v.string(),
          showDeleted: v.boolean(),
        }),
      ),
    )
    .output(GoogleAnalyticsAdminV1betaListAccountsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1betaAccountsProvisionAccountTicket: t.procedure
    .input(
      v.partial(
        v.object({
          '$.xgafv': v.picklist(['1', '2']),
          access_token: v.string(),
          alt: v.picklist(['json', 'media', 'proto']),
          callback: v.string(),
          fields: v.string(),
          key: v.string(),
          oauth_token: v.string(),
          prettyPrint: v.boolean(),
          quotaUser: v.string(),
          upload_protocol: v.string(),
          uploadType: v.string(),
          account: v.pipe(
            GoogleAnalyticsAdminV1betaAccountSchema,
            v.description('The account to create.'),
          ),
          redirectUri: v.pipe(
            v.string(),
            v.description(
              'Redirect URI where the user will be sent after accepting Terms of Service. Must be configured in Cloud Console as a Redirect URI.',
            ),
          ),
        }),
      ),
    )
    .output(GoogleAnalyticsAdminV1betaProvisionAccountTicketResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1betaProperties: t.procedure
    .input(
      v.partial(
        v.object({
          '$.xgafv': v.picklist(['1', '2']),
          access_token: v.string(),
          alt: v.picklist(['json', 'media', 'proto']),
          callback: v.string(),
          fields: v.string(),
          key: v.string(),
          oauth_token: v.string(),
          prettyPrint: v.boolean(),
          quotaUser: v.string(),
          upload_protocol: v.string(),
          uploadType: v.string(),
          filter: v.string(),
          pageSize: v.pipe(v.number(), v.integer()),
          pageToken: v.string(),
          showDeleted: v.boolean(),
        }),
      ),
    )
    .output(GoogleAnalyticsAdminV1betaListPropertiesResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1betaProperties: t.procedure
    .input(
      v.partial(
        v.object({
          '$.xgafv': v.picklist(['1', '2']),
          access_token: v.string(),
          alt: v.picklist(['json', 'media', 'proto']),
          callback: v.string(),
          fields: v.string(),
          key: v.string(),
          oauth_token: v.string(),
          prettyPrint: v.boolean(),
          quotaUser: v.string(),
          upload_protocol: v.string(),
          uploadType: v.string(),
          account: v.pipe(
            v.string(),
            v.description(
              'Immutable. The resource name of the parent account Format: accounts/{account_id} Example: "accounts/123"',
            ),
          ),
          createTime: v.pipe(
            v.string(),
            v.description('Output only. Time when the entity was originally created.'),
            v.metadata({ readOnly: true }),
          ),
          currencyCode: v.pipe(
            v.string(),
            v.description(
              'The currency type used in reports involving monetary values. Format: https://en.wikipedia.org/wiki/ISO_4217 Examples: "USD", "EUR", "JPY"',
            ),
          ),
          deleteTime: v.pipe(
            v.string(),
            v.description(
              'Output only. If set, the time at which this property was trashed. If not set, then this property is not currently in the trash can.',
            ),
            v.metadata({ readOnly: true }),
          ),
          displayName: v.pipe(
            v.string(),
            v.description(
              'Required. Human-readable display name for this property. The max allowed display name length is 100 UTF-16 code units.',
            ),
          ),
          expireTime: v.pipe(
            v.string(),
            v.description(
              'Output only. If set, the time at which this trashed property will be permanently deleted. If not set, then this property is not currently in the trash can and is not slated to be deleted.',
            ),
            v.metadata({ readOnly: true }),
          ),
          industryCategory: v.pipe(
            v.picklist([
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
            ]),
            v.description(
              'Industry associated with this property Example: AUTOMOTIVE, FOOD_AND_DRINK',
            ),
          ),
          name: v.pipe(
            v.string(),
            v.description(
              'Output only. Resource name of this property. Format: properties/{property_id} Example: "properties/1000"',
            ),
            v.metadata({ readOnly: true }),
          ),
          parent: v.pipe(
            v.string(),
            v.description(
              'Immutable. Resource name of this property\'s logical parent. Note: The Property-Moving UI can be used to change the parent. Format: accounts/{account}, properties/{property} Example: "accounts/100", "properties/101"',
            ),
          ),
          propertyType: v.pipe(
            v.picklist([
              'PROPERTY_TYPE_UNSPECIFIED',
              'PROPERTY_TYPE_ORDINARY',
              'PROPERTY_TYPE_SUBPROPERTY',
              'PROPERTY_TYPE_ROLLUP',
            ]),
            v.description(
              'Immutable. The property type for this Property resource. When creating a property, if the type is "PROPERTY_TYPE_UNSPECIFIED", then "ORDINARY_PROPERTY" will be implied. "SUBPROPERTY" and "ROLLUP_PROPERTY" types cannot yet be created with the Google Analytics Admin API.',
            ),
          ),
          serviceLevel: v.pipe(
            v.picklist([
              'SERVICE_LEVEL_UNSPECIFIED',
              'GOOGLE_ANALYTICS_STANDARD',
              'GOOGLE_ANALYTICS_360',
            ]),
            v.description(
              'Output only. The Google Analytics service level that applies to this property.',
            ),
            v.metadata({ readOnly: true }),
          ),
          timeZone: v.pipe(
            v.string(),
            v.description(
              'Required. Reporting Time Zone, used as the day boundary for reports, regardless of where the data originates. If the time zone honors DST, Analytics will automatically adjust for the changes. NOTE: Changing the time zone only affects data going forward, and is not applied retroactively. Format: https://www.iana.org/time-zones Example: "America/Los_Angeles"',
            ),
          ),
          updateTime: v.pipe(
            v.string(),
            v.description('Output only. Time when entity payload fields were last updated.'),
            v.metadata({ readOnly: true }),
          ),
        }),
      ),
    )
    .output(GoogleAnalyticsAdminV1betaPropertySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1betaAccountSearchChangeHistoryEvents: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        account: v.string(),
        action: v.optional(
          v.pipe(
            v.array(v.picklist(['ACTION_TYPE_UNSPECIFIED', 'CREATED', 'UPDATED', 'DELETED'])),
            v.description(
              'Optional. If set, only return changes that match one or more of these types of actions.',
            ),
          ),
        ),
        actorEmail: v.optional(
          v.pipe(
            v.array(v.string()),
            v.description(
              'Optional. If set, only return changes if they are made by a user in this list.',
            ),
          ),
        ),
        earliestChangeTime: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Optional. If set, only return changes made after this time (inclusive).',
            ),
          ),
        ),
        latestChangeTime: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Optional. If set, only return changes made before this time (inclusive).',
            ),
          ),
        ),
        pageSize: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            v.description(
              'Optional. The maximum number of ChangeHistoryEvent items to return. The service may return fewer than this value, even if there are additional pages. If unspecified, at most 50 items will be returned. The maximum value is 200 (higher values will be coerced to the maximum).',
            ),
          ),
        ),
        pageToken: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Optional. A page token, received from a previous `SearchChangeHistoryEvents` call. Provide this to retrieve the subsequent page. When paginating, all other parameters provided to `SearchChangeHistoryEvents` must match the call that provided the page token.',
            ),
          ),
        ),
        property: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Optional. Resource name for a child property. If set, only return changes made to this property or its child resources.',
            ),
          ),
        ),
        resourceType: v.optional(
          v.pipe(
            v.array(
              v.picklist([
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
            ),
            v.description(
              'Optional. If set, only return changes if they are for a resource that matches at least one of these types.',
            ),
          ),
        ),
      }),
    )
    .output(GoogleAnalyticsAdminV1betaSearchChangeHistoryEventsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1betaEntityRunAccessReport: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        entity: v.string(),
        dateRanges: v.optional(
          v.pipe(
            v.array(GoogleAnalyticsAdminV1betaAccessDateRangeSchema),
            v.description(
              'Date ranges of access records to read. If multiple date ranges are requested, each response row will contain a zero based date range index. If two date ranges overlap, the access records for the overlapping days is included in the response rows for both date ranges. Requests are allowed up to 2 date ranges.',
            ),
          ),
        ),
        dimensionFilter: v.optional(
          v.pipe(
            GoogleAnalyticsAdminV1betaAccessFilterExpressionSchema,
            v.description(
              'Dimension filters let you restrict report response to specific dimension values which match the filter. For example, filtering on access records of a single user. To learn more, see [Fundamentals of Dimension Filters](https://developers.google.com/analytics/devguides/reporting/data/v1/basics#dimension_filters) for examples. Metrics cannot be used in this filter.',
            ),
          ),
        ),
        dimensions: v.optional(
          v.pipe(
            v.array(GoogleAnalyticsAdminV1betaAccessDimensionSchema),
            v.description(
              'The dimensions requested and displayed in the response. Requests are allowed up to 9 dimensions.',
            ),
          ),
        ),
        limit: v.optional(
          v.pipe(
            v.string(),
            v.description(
              "The number of rows to return. If unspecified, 10,000 rows are returned. The API returns a maximum of 100,000 rows per request, no matter how many you ask for. `limit` must be positive. The API may return fewer rows than the requested `limit`, if there aren't as many remaining rows as the `limit`. For instance, there are fewer than 300 possible values for the dimension `country`, so when reporting on only `country`, you can't get more than 300 rows, even if you set `limit` to a higher value. To learn more about this pagination parameter, see [Pagination](https://developers.google.com/analytics/devguides/reporting/data/v1/basics#pagination).",
            ),
          ),
        ),
        metricFilter: v.optional(
          v.pipe(
            GoogleAnalyticsAdminV1betaAccessFilterExpressionSchema,
            v.description(
              "Metric filters allow you to restrict report response to specific metric values which match the filter. Metric filters are applied after aggregating the report's rows, similar to SQL having-clause. Dimensions cannot be used in this filter.",
            ),
          ),
        ),
        metrics: v.optional(
          v.pipe(
            v.array(GoogleAnalyticsAdminV1betaAccessMetricSchema),
            v.description(
              'The metrics requested and displayed in the response. Requests are allowed up to 10 metrics.',
            ),
          ),
        ),
        offset: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The row count of the start row. The first row is counted as row 0. If offset is unspecified, it is treated as 0. If offset is zero, then this method will return the first page of results with `limit` entries. To learn more about this pagination parameter, see [Pagination](https://developers.google.com/analytics/devguides/reporting/data/v1/basics#pagination).',
            ),
          ),
        ),
        orderBys: v.optional(
          v.pipe(
            v.array(GoogleAnalyticsAdminV1betaAccessOrderBySchema),
            v.description('Specifies how rows are ordered in the response.'),
          ),
        ),
        returnEntityQuota: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              "Toggles whether to return the current state of this Analytics Property's quota. Quota is returned in [AccessQuota](#AccessQuota). For account-level requests, this field must be false.",
            ),
          ),
        ),
        timeZone: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'This request\'s time zone if specified. If unspecified, the property\'s time zone is used. The request\'s time zone is used to interpret the start & end dates of the report. Formatted as strings from the IANA Time Zone database (https://www.iana.org/time-zones); for example "America/New_York" or "Asia/Tokyo".',
            ),
          ),
        ),
      }),
    )
    .output(GoogleAnalyticsAdminV1betaRunAccessReportResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1betaName: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        name: v.string(),
      }),
    )
    .output(GoogleAnalyticsAdminV1betaMeasurementProtocolSecretSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1betaName: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        name: v.string(),
      }),
    )
    .output(GoogleProtobufEmptySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV1betaName: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        name: v.string(),
        updateMask: v.optional(v.string()),
        adsPersonalizationEnabled: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Enable personalized advertising features with this integration. Automatically publish my Google Analytics audience lists and Google Analytics remarketing events/parameters to the linked Google Ads account. If this field is not set on create/update, it will be defaulted to true.',
            ),
          ),
        ),
        canManageClients: v.optional(
          v.pipe(
            v.boolean(),
            v.description('Output only. If true, this link is for a Google Ads manager account.'),
            v.metadata({ readOnly: true }),
          ),
        ),
        createTime: v.optional(
          v.pipe(
            v.string(),
            v.description('Output only. Time when this link was originally created.'),
            v.metadata({ readOnly: true }),
          ),
        ),
        creatorEmailAddress: v.optional(
          v.pipe(
            v.string(),
            v.description(
              "Output only. Email address of the user that created the link. An empty string will be returned if the email address can't be retrieved.",
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        customerId: v.optional(
          v.pipe(v.string(), v.description('Immutable. Google Ads customer ID.')),
        ),
        updateTime: v.optional(
          v.pipe(
            v.string(),
            v.description('Output only. Time when this link was last updated.'),
            v.metadata({ readOnly: true }),
          ),
        ),
      }),
    )
    .output(GoogleAnalyticsAdminV1betaGoogleAdsLinkSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1betaNameArchive: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        name: v.string(),
      }),
    )
    .output(GoogleProtobufEmptySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1betaParentConversionEvents: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        parent: v.string(),
        pageSize: v.optional(v.pipe(v.number(), v.integer())),
        pageToken: v.optional(v.string()),
      }),
    )
    .output(GoogleAnalyticsAdminV1betaListConversionEventsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1betaParentConversionEvents: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        parent: v.string(),
        createTime: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Output only. Time when this conversion event was created in the property.',
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        custom: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Output only. If set to true, this conversion event refers to a custom event. If set to false, this conversion event refers to a default event in GA. Default events typically have special meaning in GA. Default events are usually created for you by the GA system, but in some cases can be created by property admins. Custom events count towards the maximum number of custom conversion events that may be created per property.',
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        deletable: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Output only. If set, this event can currently be deleted with DeleteConversionEvent.',
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        eventName: v.optional(
          v.pipe(
            v.string(),
            v.description(
              "Immutable. The event name for this conversion event. Examples: 'click', 'purchase'",
            ),
          ),
        ),
        name: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Output only. Resource name of this conversion event. Format: properties/{property}/conversionEvents/{conversion_event}',
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
      }),
    )
    .output(GoogleAnalyticsAdminV1betaConversionEventSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1betaParentCustomDimensions: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        parent: v.string(),
        pageSize: v.optional(v.pipe(v.number(), v.integer())),
        pageToken: v.optional(v.string()),
      }),
    )
    .output(GoogleAnalyticsAdminV1betaListCustomDimensionsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1betaParentCustomDimensions: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        parent: v.string(),
        description: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Optional. Description for this custom dimension. Max length of 150 characters.',
            ),
          ),
        ),
        disallowAdsPersonalization: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Optional. If set to true, sets this dimension as NPA and excludes it from ads personalization. This is currently only supported by user-scoped custom dimensions.',
            ),
          ),
        ),
        displayName: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Required. Display name for this custom dimension as shown in the Analytics UI. Max length of 82 characters, alphanumeric plus space and underscore starting with a letter. Legacy system-generated display names may contain square brackets, but updates to this field will never permit square brackets.',
            ),
          ),
        ),
        name: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Output only. Resource name for this CustomDimension resource. Format: properties/{property}/customDimensions/{customDimension}',
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        parameterName: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Required. Immutable. Tagging parameter name for this custom dimension. If this is a user-scoped dimension, then this is the user property name. If this is an event-scoped dimension, then this is the event parameter name. If this is an item-scoped dimension, then this is the parameter name found in the eCommerce items array. May only contain alphanumeric and underscore characters, starting with a letter. Max length of 24 characters for user-scoped dimensions, 40 characters for event-scoped dimensions.',
            ),
          ),
        ),
        scope: v.optional(
          v.pipe(
            v.picklist(['DIMENSION_SCOPE_UNSPECIFIED', 'EVENT', 'USER', 'ITEM']),
            v.description('Required. Immutable. The scope of this dimension.'),
          ),
        ),
      }),
    )
    .output(GoogleAnalyticsAdminV1betaCustomDimensionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1betaParentCustomMetrics: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        parent: v.string(),
        pageSize: v.optional(v.pipe(v.number(), v.integer())),
        pageToken: v.optional(v.string()),
      }),
    )
    .output(GoogleAnalyticsAdminV1betaListCustomMetricsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1betaParentCustomMetrics: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        parent: v.string(),
        description: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Optional. Description for this custom dimension. Max length of 150 characters.',
            ),
          ),
        ),
        displayName: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Required. Display name for this custom metric as shown in the Analytics UI. Max length of 82 characters, alphanumeric plus space and underscore starting with a letter. Legacy system-generated display names may contain square brackets, but updates to this field will never permit square brackets.',
            ),
          ),
        ),
        measurementUnit: v.optional(
          v.pipe(
            v.picklist([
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
            ]),
            v.description("Required. The type for the custom metric's value."),
          ),
        ),
        name: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Output only. Resource name for this CustomMetric resource. Format: properties/{property}/customMetrics/{customMetric}',
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        parameterName: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Required. Immutable. Tagging name for this custom metric. If this is an event-scoped metric, then this is the event parameter name. May only contain alphanumeric and underscore charactes, starting with a letter. Max length of 40 characters for event-scoped metrics.',
            ),
          ),
        ),
        restrictedMetricType: v.optional(
          v.pipe(
            v.array(
              v.picklist(['RESTRICTED_METRIC_TYPE_UNSPECIFIED', 'COST_DATA', 'REVENUE_DATA']),
            ),
            v.description(
              'Optional. Types of restricted data that this metric may contain. Required for metrics with CURRENCY measurement unit. Must be empty for metrics with a non-CURRENCY measurement unit.',
            ),
          ),
        ),
        scope: v.optional(
          v.pipe(
            v.picklist(['METRIC_SCOPE_UNSPECIFIED', 'EVENT']),
            v.description('Required. Immutable. The scope of this custom metric.'),
          ),
        ),
      }),
    )
    .output(GoogleAnalyticsAdminV1betaCustomMetricSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1betaParentDataStreams: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        parent: v.string(),
        pageSize: v.optional(v.pipe(v.number(), v.integer())),
        pageToken: v.optional(v.string()),
      }),
    )
    .output(GoogleAnalyticsAdminV1betaListDataStreamsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1betaParentDataStreams: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        parent: v.string(),
        androidAppStreamData: v.optional(
          v.pipe(
            GoogleAnalyticsAdminV1betaDataStreamAndroidAppStreamDataSchema,
            v.description(
              'Data specific to Android app streams. Must be populated if type is ANDROID_APP_DATA_STREAM.',
            ),
          ),
        ),
        createTime: v.optional(
          v.pipe(
            v.string(),
            v.description('Output only. Time when this stream was originally created.'),
            v.metadata({ readOnly: true }),
          ),
        ),
        displayName: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Human-readable display name for the Data Stream. Required for web data streams. The max allowed display name length is 255 UTF-16 code units.',
            ),
          ),
        ),
        iosAppStreamData: v.optional(
          v.pipe(
            GoogleAnalyticsAdminV1betaDataStreamIosAppStreamDataSchema,
            v.description(
              'Data specific to iOS app streams. Must be populated if type is IOS_APP_DATA_STREAM.',
            ),
          ),
        ),
        name: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Output only. Resource name of this Data Stream. Format: properties/{property_id}/dataStreams/{stream_id} Example: "properties/1000/dataStreams/2000"',
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        type: v.optional(
          v.pipe(
            v.picklist([
              'DATA_STREAM_TYPE_UNSPECIFIED',
              'WEB_DATA_STREAM',
              'ANDROID_APP_DATA_STREAM',
              'IOS_APP_DATA_STREAM',
            ]),
            v.description('Required. Immutable. The type of this DataStream resource.'),
          ),
        ),
        updateTime: v.optional(
          v.pipe(
            v.string(),
            v.description('Output only. Time when stream payload fields were last updated.'),
            v.metadata({ readOnly: true }),
          ),
        ),
        webStreamData: v.optional(
          v.pipe(
            GoogleAnalyticsAdminV1betaDataStreamWebStreamDataSchema,
            v.description(
              'Data specific to web streams. Must be populated if type is WEB_DATA_STREAM.',
            ),
          ),
        ),
      }),
    )
    .output(GoogleAnalyticsAdminV1betaDataStreamSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1betaParentFirebaseLinks: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        parent: v.string(),
        pageSize: v.optional(v.pipe(v.number(), v.integer())),
        pageToken: v.optional(v.string()),
      }),
    )
    .output(GoogleAnalyticsAdminV1betaListFirebaseLinksResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1betaParentFirebaseLinks: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        parent: v.string(),
        createTime: v.optional(
          v.pipe(
            v.string(),
            v.description('Output only. Time when this FirebaseLink was originally created.'),
            v.metadata({ readOnly: true }),
          ),
        ),
        name: v.optional(
          v.pipe(
            v.string(),
            v.description('Output only. Example format: properties/1234/firebaseLinks/5678'),
            v.metadata({ readOnly: true }),
          ),
        ),
        project: v.optional(
          v.pipe(
            v.string(),
            v.description(
              "Immutable. Firebase project resource name. When creating a FirebaseLink, you may provide this resource name using either a project number or project ID. Once this resource has been created, returned FirebaseLinks will always have a project_name that contains a project number. Format: 'projects/{project number}' Example: 'projects/1234'",
            ),
          ),
        ),
      }),
    )
    .output(GoogleAnalyticsAdminV1betaFirebaseLinkSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1betaParentGoogleAdsLinks: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        parent: v.string(),
        pageSize: v.optional(v.pipe(v.number(), v.integer())),
        pageToken: v.optional(v.string()),
      }),
    )
    .output(GoogleAnalyticsAdminV1betaListGoogleAdsLinksResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1betaParentGoogleAdsLinks: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        parent: v.string(),
        adsPersonalizationEnabled: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Enable personalized advertising features with this integration. Automatically publish my Google Analytics audience lists and Google Analytics remarketing events/parameters to the linked Google Ads account. If this field is not set on create/update, it will be defaulted to true.',
            ),
          ),
        ),
        canManageClients: v.optional(
          v.pipe(
            v.boolean(),
            v.description('Output only. If true, this link is for a Google Ads manager account.'),
            v.metadata({ readOnly: true }),
          ),
        ),
        createTime: v.optional(
          v.pipe(
            v.string(),
            v.description('Output only. Time when this link was originally created.'),
            v.metadata({ readOnly: true }),
          ),
        ),
        creatorEmailAddress: v.optional(
          v.pipe(
            v.string(),
            v.description(
              "Output only. Email address of the user that created the link. An empty string will be returned if the email address can't be retrieved.",
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        customerId: v.optional(
          v.pipe(v.string(), v.description('Immutable. Google Ads customer ID.')),
        ),
        name: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Output only. Format: properties/{propertyId}/googleAdsLinks/{googleAdsLinkId} Note: googleAdsLinkId is not the Google Ads customer ID.',
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        updateTime: v.optional(
          v.pipe(
            v.string(),
            v.description('Output only. Time when this link was last updated.'),
            v.metadata({ readOnly: true }),
          ),
        ),
      }),
    )
    .output(GoogleAnalyticsAdminV1betaGoogleAdsLinkSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1betaParentMeasurementProtocolSecrets: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        parent: v.string(),
        pageSize: v.optional(v.pipe(v.number(), v.integer())),
        pageToken: v.optional(v.string()),
      }),
    )
    .output(GoogleAnalyticsAdminV1betaListMeasurementProtocolSecretsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1betaParentMeasurementProtocolSecrets: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        parent: v.string(),
        displayName: v.optional(
          v.pipe(
            v.string(),
            v.description('Required. Human-readable display name for this secret.'),
          ),
        ),
        name: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Output only. Resource name of this secret. This secret may be a child of any type of stream. Format: properties/{property}/dataStreams/{dataStream}/measurementProtocolSecrets/{measurementProtocolSecret}',
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        secretValue: v.optional(
          v.pipe(
            v.string(),
            v.description(
              "Output only. The measurement protocol secret value. Pass this value to the api_secret field of the Measurement Protocol API when sending hits to this secret's parent property.",
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
      }),
    )
    .output(GoogleAnalyticsAdminV1betaMeasurementProtocolSecretSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1betaPropertyAcknowledgeUserDataCollection: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        property: v.string(),
        acknowledgement: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Required. An acknowledgement that the caller of this method understands the terms of user data collection. This field must contain the exact value: "I acknowledge that I have the necessary privacy disclosures and rights from my end users for the collection and processing of their data, including the association of such data with the visitation information Google Analytics collects from my site and/or app property."',
            ),
          ),
        ),
      }),
    )
    .output(GoogleAnalyticsAdminV1betaAcknowledgeUserDataCollectionResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
