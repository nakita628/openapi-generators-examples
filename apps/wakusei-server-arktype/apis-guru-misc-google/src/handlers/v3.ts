import { os } from '@orpc/server'
import { type } from 'arktype'
import {
  AccountLinkSchema,
  AccountLinkTargetSchema,
  BrandSchema,
  CreateReconciliationReportResponseSchema,
  DisplayNameDisapprovalReasonSchema,
  EmptySchema,
  IconSchema,
  ListAccountLinksResponseSchema,
  ListBrandsResponseSchema,
  ListHotelViewsResponseSchema,
  ListIconsResponseSchema,
  ListPriceAccuracyViewsResponseSchema,
  ListPriceCoverageViewsResponseSchema,
  ListReconciliationReportsResponseSchema,
  LocalizedTextSchema,
  PriceCoverageViewSchema,
  QueryFreeBookingLinksReportResponseSchema,
  QueryParticipationReportResponseSchema,
  QueryPropertyPerformanceReportResponseSchema,
  ReconciliationReportSchema,
  SetLiveOnGoogleResponseSchema,
  SummarizeHotelViewsResponseSchema,
  SummarizePriceAccuracyResponseSchema,
  ValidateReconciliationReportResponseSchema,
  VerifyListingsResponseSchema,
} from '../components'

export const postV3AccountHotelsSetLiveOnGoogle = os
  .route({
    method: 'POST',
    path: '/v3/{account}/hotels:setLiveOnGoogle',
    tags: ['accounts'],
    description:
      'Collection-level custom method to update the Live on Google status for multiple properties. Each call can turn on or off multiple hotels. To turn some hotels on and turn some hotels off, you will have to make multiple calls.',
    successDescription: 'Successful response',
  })
  .input(
    type({
      account: type('string'),
      '$.xgafv?': type("'1' | '2'"),
      'access_token?': type('string'),
      'alt?': type("'json' | 'media' | 'proto'"),
      'callback?': type('string'),
      'fields?': type('string'),
      'key?': type('string'),
      'oauth_token?': type('string'),
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': type('string'),
      'upload_protocol?': type('string'),
      'uploadType?': type('string'),
      'liveOnGoogle?': type('boolean').describe(
        'Required. Whether the property will show on Google. When true, Google will show the properties if their integration is complete and the property is available. When false, Google will never show the properties.',
      ),
      'partnerHotelIds?': type('string[]').describe(
        'Required. Identifies the properties to update with the liveOnGoogle setting.',
      ),
    }),
  )
  .output(SetLiveOnGoogleResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV3Name = os
  .route({
    method: 'GET',
    path: '/v3/{name}',
    tags: ['accounts'],
    description: 'Returns a reconciliation report.',
    successDescription: 'Successful response',
  })
  .input(
    type({
      name: type('string'),
      '$.xgafv?': type("'1' | '2'"),
      'access_token?': type('string'),
      'alt?': type("'json' | 'media' | 'proto'"),
      'callback?': type('string'),
      'fields?': type('string'),
      'key?': type('string'),
      'oauth_token?': type('string'),
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': type('string'),
      'upload_protocol?': type('string'),
      'uploadType?': type('string'),
      'includeMatchedPrices?': type(
        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
      ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
      'includeNonScoring?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'includePixels?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    }),
  )
  .output(ReconciliationReportSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteV3Name = os
  .route({
    method: 'DELETE',
    path: '/v3/{name}',
    tags: ['accounts'],
    description: 'Deletes an account link.',
    successDescription: 'Successful response',
  })
  .input(
    type({
      name: type('string'),
      '$.xgafv?': type("'1' | '2'"),
      'access_token?': type('string'),
      'alt?': type("'json' | 'media' | 'proto'"),
      'callback?': type('string'),
      'fields?': type('string'),
      'key?': type('string'),
      'oauth_token?': type('string'),
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': type('string'),
      'upload_protocol?': type('string'),
      'uploadType?': type('string'),
    }),
  )
  .output(EmptySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchV3Name = os
  .route({
    method: 'PATCH',
    path: '/v3/{name}',
    tags: ['accounts'],
    description: 'Updates a brand.',
    successDescription: 'Successful response',
  })
  .input(
    type({
      name: type('string'),
      '$.xgafv?': type("'1' | '2'"),
      'access_token?': type('string'),
      'alt?': type("'json' | 'media' | 'proto'"),
      'callback?': type('string'),
      'fields?': type('string'),
      'key?': type('string'),
      'oauth_token?': type('string'),
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': type('string'),
      'upload_protocol?': type('string'),
      'uploadType?': type('string'),
      'allowMissing?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'updateMask?': type('string'),
      'activeDisplayNames?': type(LocalizedTextSchema)
        .array()
        .describe(
          "Output only. The brand's active display names in all provided languages, only present if the display name is approved for all provided languages.",
        ),
      'activeIcon?': type('string').describe(
        "Output only. The brand's active [accounts.icon](/hotels/hotel-prices/api-reference/rest/v3/accounts.icons#resource:-iconresource). The value refers to the icons's resource name in the format `accounts/{account_id}/icons/{icon_id}`. An active icon is one that has been approved.",
      ),
      'activeIconUri?': type('string').describe(
        'Output only. URL of the active icon, only present when the icon has been approved.',
      ),
      'displayNameDisapprovalReason?': type(DisplayNameDisapprovalReasonSchema)
        .array()
        .describe(
          "Output only. Display name's disapproval reason. Only applies to display names with the review state 'REJECTED'.",
        ),
      'displayNameState?': type(
        "'REVIEW_STATE_UNSPECIFIED' | 'REVIEW_STATE_NEW' | 'APPROVED' | 'REJECTED'",
      ).describe(
        "Output only. The brand's display names review state, which applies to all display name language entries. If there are both submitted and active display names, this refers to the submitted display names.",
      ),
      'displayNames?': type(LocalizedTextSchema)
        .array()
        .describe(
          "Input only. The name Google displays for the brand's properties. Setting the display names is only necessary if you want to override the landing page display name or account-level display name for the brand. Google reviews the display names for appropriate content. When there are multiple languages, Google will only show the display names once Google approves all the languages.",
        ),
      'icon?': type('string').describe(
        "Input only. The brand's [accounts.icon](/hotels/hotel-prices/api-reference/rest/v3/accounts.icons#resource:-iconresource) identifying the brand's icon. The value refers to the icons's resource name in the format `accounts/{account_id}/icons/{icon_id}`.",
      ),
      'iconDisapprovalReasons?': type(
        "'IMAGE_DISAPPROVAL_REASON_UNSPECIFIED' | 'NOT_LIKE_SITE' | 'OFFENSIVE' | 'LOW_QUALITY' | 'ANIMATED' | 'BAD_BACKGROUND' | 'TEXT_TOO_SMALL'",
      )
        .array()
        .describe(
          "Output only. The icon's disapproval reason(s). Only applies to submitted icons with `REJECTED` state.",
        ),
      'iconState?': type(
        "'REVIEW_STATE_UNSPECIFIED' | 'REVIEW_STATE_NEW' | 'APPROVED' | 'REJECTED'",
      ).describe(
        "Output only. The brand's icon's review state. If there are both submitted and active icons, this refers to the submitted icon.",
      ),
      'propertyCount?': type('string').describe(
        'Output only. The number of properties with the corresponding brand ID.',
      ),
      'submittedDisplayNames?': type(LocalizedTextSchema)
        .array()
        .describe(
          "Output only. The brand's submitted display names in all provided languages, only present if the display name is new or rejected for any language.",
        ),
      'submittedIcon?': type('string').describe(
        "Output only. The brand's submitted [accounts.icon](/hotels/hotel-prices/api-reference/rest/v3/accounts.icons#resource:-iconresource). The value refers to the icons's resource name in the format `accounts/{account_id}/icons/{icon_id}`. A submitted icon is one that is new or rejected.",
      ),
    }),
  )
  .output(BrandSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV3NameFreeBookingLinksReportViewsQuery = os
  .route({
    method: 'GET',
    path: '/v3/{name}/freeBookingLinksReportViews:query',
    tags: ['accounts'],
    description:
      '**DEPRECATED:** Use PropertyPerformanceReportService.QueryPropertyPerformanceReport, which also has impression reporting, instead. Provides the ability to query (get, filter, and segment) a free booking links report for a specific account.',
    successDescription: 'Successful response',
  })
  .input(
    type({
      name: type('string'),
      '$.xgafv?': type("'1' | '2'"),
      'access_token?': type('string'),
      'alt?': type("'json' | 'media' | 'proto'"),
      'callback?': type('string'),
      'fields?': type('string'),
      'key?': type('string'),
      'oauth_token?': type('string'),
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': type('string'),
      'upload_protocol?': type('string'),
      'uploadType?': type('string'),
      'aggregateBy?': type('string'),
      'filter?': type('string'),
      'pageSize?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'pageToken?': type('string'),
    }),
  )
  .output(QueryFreeBookingLinksReportResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV3NameParticipationReportViewsQuery = os
  .route({
    method: 'GET',
    path: '/v3/{name}/participationReportViews:query',
    tags: ['accounts'],
    description:
      'Provides the ability to query (get, filter, and segment) a participation report for a particular account.',
    successDescription: 'Successful response',
  })
  .input(
    type({
      name: type('string'),
      '$.xgafv?': type("'1' | '2'"),
      'access_token?': type('string'),
      'alt?': type("'json' | 'media' | 'proto'"),
      'callback?': type('string'),
      'fields?': type('string'),
      'key?': type('string'),
      'oauth_token?': type('string'),
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': type('string'),
      'upload_protocol?': type('string'),
      'uploadType?': type('string'),
      'aggregateBy?': type('string'),
      'filter?': type('string'),
      'pageSize?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'pageToken?': type('string'),
    }),
  )
  .output(QueryParticipationReportResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV3NamePropertyPerformanceReportViewsQuery = os
  .route({
    method: 'GET',
    path: '/v3/{name}/propertyPerformanceReportViews:query',
    tags: ['accounts'],
    description:
      'Provides the ability to query (get, filter, and segment) a property performance links report for a specific account.',
    successDescription: 'Successful response',
  })
  .input(
    type({
      name: type('string'),
      '$.xgafv?': type("'1' | '2'"),
      'access_token?': type('string'),
      'alt?': type("'json' | 'media' | 'proto'"),
      'callback?': type('string'),
      'fields?': type('string'),
      'key?': type('string'),
      'oauth_token?': type('string'),
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': type('string'),
      'upload_protocol?': type('string'),
      'uploadType?': type('string'),
      'aggregateBy?': type('string'),
      'filter?': type('string'),
      'pageSize?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'pageToken?': type('string'),
    }),
  )
  .output(QueryPropertyPerformanceReportResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV3ParentAccountLinks = os
  .route({
    method: 'GET',
    path: '/v3/{parent}/accountLinks',
    tags: ['accounts'],
    description: 'Returns the account links for a Hotel Center account.',
    successDescription: 'Successful response',
  })
  .input(
    type({
      parent: type('string'),
      '$.xgafv?': type("'1' | '2'"),
      'access_token?': type('string'),
      'alt?': type("'json' | 'media' | 'proto'"),
      'callback?': type('string'),
      'fields?': type('string'),
      'key?': type('string'),
      'oauth_token?': type('string'),
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': type('string'),
      'upload_protocol?': type('string'),
      'uploadType?': type('string'),
    }),
  )
  .output(ListAccountLinksResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV3ParentAccountLinks = os
  .route({
    method: 'POST',
    path: '/v3/{parent}/accountLinks',
    tags: ['accounts'],
    description:
      'Creates a new account link between a Hotel Center account and a Google Ads account.',
    successDescription: 'Successful response',
  })
  .input(
    type({
      parent: type('string'),
      '$.xgafv?': type("'1' | '2'"),
      'access_token?': type('string'),
      'alt?': type("'json' | 'media' | 'proto'"),
      'callback?': type('string'),
      'fields?': type('string'),
      'key?': type('string'),
      'oauth_token?': type('string'),
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': type('string'),
      'upload_protocol?': type('string'),
      'uploadType?': type('string'),
      'accountLinkTarget?': AccountLinkTargetSchema,
      'googleAdsCustomerName?': type('string').describe(
        'Required for CREATE requests. The value representing the Google Ads customer ID in the format `customers/{google_ads_customer_id}`. For example: `customers/0123456789`. Note that the `googleAdsCustomerName` field is not returned in responses to GET requests.',
      ),
      'name?': type('string').describe(
        'The resource name for the account link in the format `accounts/{account_id}/accountLinks/{account_link_id}`.',
      ),
      'status?': type(
        "'ACCOUNT_LINK_STATUS_UNSPECIFIED' | 'ACCOUNT_LINK_STATUS_UNKNOWN' | 'REQUESTED_FROM_HOTEL_CENTER' | 'REQUESTED_FROM_GOOGLE_ADS' | 'APPROVED'",
      ).describe('The current status of the account link.'),
    }),
  )
  .output(AccountLinkSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV3ParentBrands = os
  .route({
    method: 'GET',
    path: '/v3/{parent}/brands',
    tags: ['accounts'],
    description: 'Returns the brands for a partner account.',
    successDescription: 'Successful response',
  })
  .input(
    type({
      parent: type('string'),
      '$.xgafv?': type("'1' | '2'"),
      'access_token?': type('string'),
      'alt?': type("'json' | 'media' | 'proto'"),
      'callback?': type('string'),
      'fields?': type('string'),
      'key?': type('string'),
      'oauth_token?': type('string'),
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': type('string'),
      'upload_protocol?': type('string'),
      'uploadType?': type('string'),
    }),
  )
  .output(ListBrandsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV3ParentBrands = os
  .route({
    method: 'POST',
    path: '/v3/{parent}/brands',
    tags: ['accounts'],
    description:
      'Creates a new brand. Because Google detects brands from your existing properties, you only need this operation when you want to configure a brand before you send its properties to Google. Note that it might take a couple of days after your listing feed first provides a brand for the brand to appear.',
    successDescription: 'Successful response',
  })
  .input(
    type({
      parent: type('string'),
      '$.xgafv?': type("'1' | '2'"),
      'access_token?': type('string'),
      'alt?': type("'json' | 'media' | 'proto'"),
      'callback?': type('string'),
      'fields?': type('string'),
      'key?': type('string'),
      'oauth_token?': type('string'),
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': type('string'),
      'upload_protocol?': type('string'),
      'uploadType?': type('string'),
      'brandId?': type('string'),
      'activeDisplayNames?': type(LocalizedTextSchema)
        .array()
        .describe(
          "Output only. The brand's active display names in all provided languages, only present if the display name is approved for all provided languages.",
        ),
      'activeIcon?': type('string').describe(
        "Output only. The brand's active [accounts.icon](/hotels/hotel-prices/api-reference/rest/v3/accounts.icons#resource:-iconresource). The value refers to the icons's resource name in the format `accounts/{account_id}/icons/{icon_id}`. An active icon is one that has been approved.",
      ),
      'activeIconUri?': type('string').describe(
        'Output only. URL of the active icon, only present when the icon has been approved.',
      ),
      'displayNameDisapprovalReason?': type(DisplayNameDisapprovalReasonSchema)
        .array()
        .describe(
          "Output only. Display name's disapproval reason. Only applies to display names with the review state 'REJECTED'.",
        ),
      'displayNameState?': type(
        "'REVIEW_STATE_UNSPECIFIED' | 'REVIEW_STATE_NEW' | 'APPROVED' | 'REJECTED'",
      ).describe(
        "Output only. The brand's display names review state, which applies to all display name language entries. If there are both submitted and active display names, this refers to the submitted display names.",
      ),
      'displayNames?': type(LocalizedTextSchema)
        .array()
        .describe(
          "Input only. The name Google displays for the brand's properties. Setting the display names is only necessary if you want to override the landing page display name or account-level display name for the brand. Google reviews the display names for appropriate content. When there are multiple languages, Google will only show the display names once Google approves all the languages.",
        ),
      'icon?': type('string').describe(
        "Input only. The brand's [accounts.icon](/hotels/hotel-prices/api-reference/rest/v3/accounts.icons#resource:-iconresource) identifying the brand's icon. The value refers to the icons's resource name in the format `accounts/{account_id}/icons/{icon_id}`.",
      ),
      'iconDisapprovalReasons?': type(
        "'IMAGE_DISAPPROVAL_REASON_UNSPECIFIED' | 'NOT_LIKE_SITE' | 'OFFENSIVE' | 'LOW_QUALITY' | 'ANIMATED' | 'BAD_BACKGROUND' | 'TEXT_TOO_SMALL'",
      )
        .array()
        .describe(
          "Output only. The icon's disapproval reason(s). Only applies to submitted icons with `REJECTED` state.",
        ),
      'iconState?': type(
        "'REVIEW_STATE_UNSPECIFIED' | 'REVIEW_STATE_NEW' | 'APPROVED' | 'REJECTED'",
      ).describe(
        "Output only. The brand's icon's review state. If there are both submitted and active icons, this refers to the submitted icon.",
      ),
      'name?': type('string').describe(
        "Output only. The resource name for the brand in the format `accounts/{account_id}/brands/{brand_id}`. The `brand_id` corresponds to the partner's brand identifier used for landing page matching and the property-level brand identifier. A default brand is applied to properties that do not have a brand. The `brand_id` of the default brand is `NO_BRAND_ID`. It can be fetched and updated like any configured brand.",
      ),
      'propertyCount?': type('string').describe(
        'Output only. The number of properties with the corresponding brand ID.',
      ),
      'submittedDisplayNames?': type(LocalizedTextSchema)
        .array()
        .describe(
          "Output only. The brand's submitted display names in all provided languages, only present if the display name is new or rejected for any language.",
        ),
      'submittedIcon?': type('string').describe(
        "Output only. The brand's submitted [accounts.icon](/hotels/hotel-prices/api-reference/rest/v3/accounts.icons#resource:-iconresource). The value refers to the icons's resource name in the format `accounts/{account_id}/icons/{icon_id}`. A submitted icon is one that is new or rejected.",
      ),
    }),
  )
  .output(BrandSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV3ParentHotelViews = os
  .route({
    method: 'GET',
    path: '/v3/{parent}/hotelViews',
    tags: ['accounts'],
    description: 'Returns the list of hotel views.',
    successDescription: 'Successful response',
  })
  .input(
    type({
      parent: type('string'),
      '$.xgafv?': type("'1' | '2'"),
      'access_token?': type('string'),
      'alt?': type("'json' | 'media' | 'proto'"),
      'callback?': type('string'),
      'fields?': type('string'),
      'key?': type('string'),
      'oauth_token?': type('string'),
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': type('string'),
      'upload_protocol?': type('string'),
      'uploadType?': type('string'),
      'filter?': type('string'),
      'pageSize?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'pageToken?': type('string'),
    }),
  )
  .output(ListHotelViewsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV3ParentHotelViewsSummarize = os
  .route({
    method: 'GET',
    path: '/v3/{parent}/hotelViews:summarize',
    tags: ['accounts'],
    description: 'Returns summarized information about hotels.',
    successDescription: 'Successful response',
  })
  .input(
    type({
      parent: type('string'),
      '$.xgafv?': type("'1' | '2'"),
      'access_token?': type('string'),
      'alt?': type("'json' | 'media' | 'proto'"),
      'callback?': type('string'),
      'fields?': type('string'),
      'key?': type('string'),
      'oauth_token?': type('string'),
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': type('string'),
      'upload_protocol?': type('string'),
      'uploadType?': type('string'),
    }),
  )
  .output(SummarizeHotelViewsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV3ParentIcons = os
  .route({
    method: 'GET',
    path: '/v3/{parent}/icons',
    tags: ['accounts'],
    description: 'Returns the `Icon`s for a partner account.',
    successDescription: 'Successful response',
  })
  .input(
    type({
      parent: type('string'),
      '$.xgafv?': type("'1' | '2'"),
      'access_token?': type('string'),
      'alt?': type("'json' | 'media' | 'proto'"),
      'callback?': type('string'),
      'fields?': type('string'),
      'key?': type('string'),
      'oauth_token?': type('string'),
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': type('string'),
      'upload_protocol?': type('string'),
      'uploadType?': type('string'),
    }),
  )
  .output(ListIconsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV3ParentIcons = os
  .route({
    method: 'POST',
    path: '/v3/{parent}/icons',
    tags: ['accounts'],
    description:
      "Uploads a new icon and starts its review process. Generates an `icon_id` and includes it in the icon's resource name, which is the format `accounts/{account_id}/icons/{icon_id}` Returns HTTP status 400 and doesn't trigger the review process if the icon has any of these conditions: * Image is not in PNG format, or not convertible to PNG format. * Size less than 72 pixels * Size greater than 1200 pixels * Aspect ratio other than 1:1",
    successDescription: 'Successful response',
  })
  .input(
    type({
      parent: type('string'),
      '$.xgafv?': type("'1' | '2'"),
      'access_token?': type('string'),
      'alt?': type("'json' | 'media' | 'proto'"),
      'callback?': type('string'),
      'fields?': type('string'),
      'key?': type('string'),
      'oauth_token?': type('string'),
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': type('string'),
      'upload_protocol?': type('string'),
      'uploadType?': type('string'),
      'disapprovalReasons?': type(
        "'IMAGE_DISAPPROVAL_REASON_UNSPECIFIED' | 'NOT_LIKE_SITE' | 'OFFENSIVE' | 'LOW_QUALITY' | 'ANIMATED' | 'BAD_BACKGROUND' | 'TEXT_TOO_SMALL'",
      )
        .array()
        .describe(
          "Output only. The icon's disapproval reason(s). Only applies to icons with `REJECTED` state.",
        ),
      'iconUri?': type('string').describe(
        "Output only. The approved icon's Google-hosted URI. Only applies to icons with `APPROVED` state.",
      ),
      'imageData?': type('string').describe(
        'Required. Input only. The icon contents, which must be in PNG format, or convertible to PNG.',
      ),
      'name?': type('string').describe(
        'Required. Output only. The resource name for the icon in the format `accounts/{account_id}/icons/{icon_id}`. Google generates the `icon_id` during the `create` operation. Use the `icon_id` to associate the icon with a brand using the [accounts.brands](/hotels/hotel-prices/api-reference/rest/v3/accounts.brands#resource:-brand) API.',
      ),
      'reference?': type('string').describe(
        "Optional. Value for tracking the icon. It could be the primary key to your icon in your system, or the icon's filename. Google does not use this value.",
      ),
      'state?': type("'STATE_UNSPECIFIED' | 'NEW' | 'APPROVED' | 'REJECTED'").describe(
        "Output only. The icon's current state.",
      ),
    }),
  )
  .output(IconSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV3ParentListingsVerify = os
  .route({
    method: 'POST',
    path: '/v3/{parent}/listings:verify',
    tags: ['accounts'],
    description: 'returns verified listings with data issues and serving eligibilities',
    successDescription: 'Successful response',
  })
  .input(
    type({
      parent: type('string'),
      '$.xgafv?': type("'1' | '2'"),
      'access_token?': type('string'),
      'alt?': type("'json' | 'media' | 'proto'"),
      'callback?': type('string'),
      'fields?': type('string'),
      'key?': type('string'),
      'oauth_token?': type('string'),
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': type('string'),
      'upload_protocol?': type('string'),
      'uploadType?': type('string'),
      'xmlListing?': type('string').describe(
        'A listing that follows the XML format specified in https://developers.google.com/hotels/hotel-prices/xml-reference/hotel-list-feed.',
      ),
    }),
  )
  .output(VerifyListingsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV3ParentPriceAccuracyViews = os
  .route({
    method: 'GET',
    path: '/v3/{parent}/priceAccuracyViews',
    tags: ['accounts'],
    description: 'Lists the available price accuracy views.',
    successDescription: 'Successful response',
  })
  .input(
    type({
      parent: type('string'),
      '$.xgafv?': type("'1' | '2'"),
      'access_token?': type('string'),
      'alt?': type("'json' | 'media' | 'proto'"),
      'callback?': type('string'),
      'fields?': type('string'),
      'key?': type('string'),
      'oauth_token?': type('string'),
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': type('string'),
      'upload_protocol?': type('string'),
      'uploadType?': type('string'),
    }),
  )
  .output(ListPriceAccuracyViewsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV3ParentPriceAccuracyViewsSummarize = os
  .route({
    method: 'GET',
    path: '/v3/{parent}/priceAccuracyViews:summarize',
    tags: ['accounts'],
    description: 'Returns the price accuracy summary.',
    successDescription: 'Successful response',
  })
  .input(
    type({
      parent: type('string'),
      '$.xgafv?': type("'1' | '2'"),
      'access_token?': type('string'),
      'alt?': type("'json' | 'media' | 'proto'"),
      'callback?': type('string'),
      'fields?': type('string'),
      'key?': type('string'),
      'oauth_token?': type('string'),
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': type('string'),
      'upload_protocol?': type('string'),
      'uploadType?': type('string'),
    }),
  )
  .output(SummarizePriceAccuracyResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV3ParentPriceCoverageViews = os
  .route({
    method: 'GET',
    path: '/v3/{parent}/priceCoverageViews',
    tags: ['accounts'],
    description: 'Returns the entire price coverage history.',
    successDescription: 'Successful response',
  })
  .input(
    type({
      parent: type('string'),
      '$.xgafv?': type("'1' | '2'"),
      'access_token?': type('string'),
      'alt?': type("'json' | 'media' | 'proto'"),
      'callback?': type('string'),
      'fields?': type('string'),
      'key?': type('string'),
      'oauth_token?': type('string'),
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': type('string'),
      'upload_protocol?': type('string'),
      'uploadType?': type('string'),
    }),
  )
  .output(ListPriceCoverageViewsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV3ParentPriceCoverageViewsLatest = os
  .route({
    method: 'GET',
    path: '/v3/{parent}/priceCoverageViews:latest',
    tags: ['accounts'],
    description: 'Returns the latest price coverage view in full detail.',
    successDescription: 'Successful response',
  })
  .input(
    type({
      parent: type('string'),
      '$.xgafv?': type("'1' | '2'"),
      'access_token?': type('string'),
      'alt?': type("'json' | 'media' | 'proto'"),
      'callback?': type('string'),
      'fields?': type('string'),
      'key?': type('string'),
      'oauth_token?': type('string'),
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': type('string'),
      'upload_protocol?': type('string'),
      'uploadType?': type('string'),
    }),
  )
  .output(PriceCoverageViewSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV3ParentReconciliationReports = os
  .route({
    method: 'GET',
    path: '/v3/{parent}/reconciliationReports',
    tags: ['accounts'],
    description: 'Returns a list of the names of created reconciliation reports.',
    successDescription: 'Successful response',
  })
  .input(
    type({
      parent: type('string'),
      '$.xgafv?': type("'1' | '2'"),
      'access_token?': type('string'),
      'alt?': type("'json' | 'media' | 'proto'"),
      'callback?': type('string'),
      'fields?': type('string'),
      'key?': type('string'),
      'oauth_token?': type('string'),
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': type('string'),
      'upload_protocol?': type('string'),
      'uploadType?': type('string'),
      'endDate?': type('string'),
      'startDate?': type('string'),
    }),
  )
  .output(ListReconciliationReportsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV3ParentReconciliationReports = os
  .route({
    method: 'POST',
    path: '/v3/{parent}/reconciliationReports',
    tags: ['accounts'],
    description: 'Creates a reconciliation report and uploads it to Google.',
    successDescription: 'Successful response',
  })
  .input(
    type({
      parent: type('string'),
      '$.xgafv?': type("'1' | '2'"),
      'access_token?': type('string'),
      'alt?': type("'json' | 'media' | 'proto'"),
      'callback?': type('string'),
      'fields?': type('string'),
      'key?': type('string'),
      'oauth_token?': type('string'),
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': type('string'),
      'upload_protocol?': type('string'),
      'uploadType?': type('string'),
      'contents?': type('string').describe(
        'Required. The contents of the commission report. Report contents must conform to the requirements specified in [Reconciliation reports] (//support.google.com/hotelprices/answer/7019060#creating).',
      ),
      'fileName?': type('string').describe(
        'Required. Desired filename of the reconciliation report.',
      ),
      'name?': type('string').describe(
        'Resource name in the format `accounts/{account_id}/reconciliationReports/{datetime}~{filename}`. The value for `{datetime}` must be from 0001-01-01T00:00:00 to 9999-12-31T23:59:59 inclusive.',
      ),
    }),
  )
  .output(CreateReconciliationReportResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV3ParentReconciliationReportsValidate = os
  .route({
    method: 'POST',
    path: '/v3/{parent}/reconciliationReports:validate',
    tags: ['accounts'],
    description: 'Validates a reconciliation report.',
    successDescription: 'Successful response',
  })
  .input(
    type({
      parent: type('string'),
      '$.xgafv?': type("'1' | '2'"),
      'access_token?': type('string'),
      'alt?': type("'json' | 'media' | 'proto'"),
      'callback?': type('string'),
      'fields?': type('string'),
      'key?': type('string'),
      'oauth_token?': type('string'),
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': type('string'),
      'upload_protocol?': type('string'),
      'uploadType?': type('string'),
      'contents?': type('string').describe(
        'Required. The contents of the commission report. Report contents must conform to the requirements specified in [Reconciliation reports] (//support.google.com/hotelprices/answer/7019060#creating).',
      ),
      'fileName?': type('string').describe(
        'Required. Desired filename of the reconciliation report.',
      ),
      'name?': type('string').describe(
        'Resource name in the format `accounts/{account_id}/reconciliationReports/{datetime}~{filename}`. The value for `{datetime}` must be from 0001-01-01T00:00:00 to 9999-12-31T23:59:59 inclusive.',
      ),
    }),
  )
  .output(ValidateReconciliationReportResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
