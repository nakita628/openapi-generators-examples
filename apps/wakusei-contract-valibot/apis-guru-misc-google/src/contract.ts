import { oc } from '@orpc/contract'
import * as v from 'valibot'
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
} from './components'

export const contract = {
  postV3AccountHotelsSetLiveOnGoogle: oc
    .route({
      method: 'POST',
      path: '/v3/{account}/hotels:setLiveOnGoogle',
      tags: ['accounts'],
      description:
        'Collection-level custom method to update the Live on Google status for multiple properties. Each call can turn on or off multiple hotels. To turn some hotels on and turn some hotels off, you will have to make multiple calls.',
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        account: v.string(),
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
        liveOnGoogle: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Required. Whether the property will show on Google. When true, Google will show the properties if their integration is complete and the property is available. When false, Google will never show the properties.',
            ),
          ),
        ),
        partnerHotelIds: v.optional(
          v.pipe(
            v.array(v.string()),
            v.description(
              'Required. Identifies the properties to update with the liveOnGoogle setting.',
            ),
          ),
        ),
      }),
    )
    .output(SetLiveOnGoogleResponseSchema),
  getV3Name: oc
    .route({
      method: 'GET',
      path: '/v3/{name}',
      tags: ['accounts'],
      description: 'Returns a reconciliation report.',
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        name: v.string(),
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
        includeMatchedPrices: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        includeNonScoring: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        includePixels: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
      }),
    )
    .output(ReconciliationReportSchema),
  deleteV3Name: oc
    .route({
      method: 'DELETE',
      path: '/v3/{name}',
      tags: ['accounts'],
      description: 'Deletes an account link.',
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        name: v.string(),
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
    .output(EmptySchema),
  patchV3Name: oc
    .route({
      method: 'PATCH',
      path: '/v3/{name}',
      tags: ['accounts'],
      description: 'Updates a brand.',
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        name: v.string(),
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
        allowMissing: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        updateMask: v.optional(v.string()),
        activeDisplayNames: v.optional(
          v.pipe(
            v.array(LocalizedTextSchema),
            v.description(
              "Output only. The brand's active display names in all provided languages, only present if the display name is approved for all provided languages.",
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        activeIcon: v.optional(
          v.pipe(
            v.string(),
            v.description(
              "Output only. The brand's active [accounts.icon](/hotels/hotel-prices/api-reference/rest/v3/accounts.icons#resource:-iconresource). The value refers to the icons's resource name in the format `accounts/{account_id}/icons/{icon_id}`. An active icon is one that has been approved.",
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        activeIconUri: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Output only. URL of the active icon, only present when the icon has been approved.',
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        displayNameDisapprovalReason: v.optional(
          v.pipe(
            v.array(DisplayNameDisapprovalReasonSchema),
            v.description(
              "Output only. Display name's disapproval reason. Only applies to display names with the review state 'REJECTED'.",
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        displayNameState: v.optional(
          v.pipe(
            v.picklist(['REVIEW_STATE_UNSPECIFIED', 'REVIEW_STATE_NEW', 'APPROVED', 'REJECTED']),
            v.description(
              "Output only. The brand's display names review state, which applies to all display name language entries. If there are both submitted and active display names, this refers to the submitted display names.",
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        displayNames: v.optional(
          v.pipe(
            v.array(LocalizedTextSchema),
            v.description(
              "Input only. The name Google displays for the brand's properties. Setting the display names is only necessary if you want to override the landing page display name or account-level display name for the brand. Google reviews the display names for appropriate content. When there are multiple languages, Google will only show the display names once Google approves all the languages.",
            ),
          ),
        ),
        icon: v.optional(
          v.pipe(
            v.string(),
            v.description(
              "Input only. The brand's [accounts.icon](/hotels/hotel-prices/api-reference/rest/v3/accounts.icons#resource:-iconresource) identifying the brand's icon. The value refers to the icons's resource name in the format `accounts/{account_id}/icons/{icon_id}`.",
            ),
          ),
        ),
        iconDisapprovalReasons: v.optional(
          v.pipe(
            v.array(
              v.picklist([
                'IMAGE_DISAPPROVAL_REASON_UNSPECIFIED',
                'NOT_LIKE_SITE',
                'OFFENSIVE',
                'LOW_QUALITY',
                'ANIMATED',
                'BAD_BACKGROUND',
                'TEXT_TOO_SMALL',
              ]),
            ),
            v.description(
              "Output only. The icon's disapproval reason(s). Only applies to submitted icons with `REJECTED` state.",
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        iconState: v.optional(
          v.pipe(
            v.picklist(['REVIEW_STATE_UNSPECIFIED', 'REVIEW_STATE_NEW', 'APPROVED', 'REJECTED']),
            v.description(
              "Output only. The brand's icon's review state. If there are both submitted and active icons, this refers to the submitted icon.",
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        propertyCount: v.optional(
          v.pipe(
            v.string(),
            v.description('Output only. The number of properties with the corresponding brand ID.'),
            v.metadata({ readOnly: true }),
          ),
        ),
        submittedDisplayNames: v.optional(
          v.pipe(
            v.array(LocalizedTextSchema),
            v.description(
              "Output only. The brand's submitted display names in all provided languages, only present if the display name is new or rejected for any language.",
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        submittedIcon: v.optional(
          v.pipe(
            v.string(),
            v.description(
              "Output only. The brand's submitted [accounts.icon](/hotels/hotel-prices/api-reference/rest/v3/accounts.icons#resource:-iconresource). The value refers to the icons's resource name in the format `accounts/{account_id}/icons/{icon_id}`. A submitted icon is one that is new or rejected.",
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
      }),
    )
    .output(BrandSchema),
  getV3NameFreeBookingLinksReportViewsQuery: oc
    .route({
      method: 'GET',
      path: '/v3/{name}/freeBookingLinksReportViews:query',
      tags: ['accounts'],
      description:
        '**DEPRECATED:** Use PropertyPerformanceReportService.QueryPropertyPerformanceReport, which also has impression reporting, instead. Provides the ability to query (get, filter, and segment) a free booking links report for a specific account.',
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        name: v.string(),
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
        aggregateBy: v.optional(v.string()),
        filter: v.optional(v.string()),
        pageSize: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        pageToken: v.optional(v.string()),
      }),
    )
    .output(QueryFreeBookingLinksReportResponseSchema),
  getV3NameParticipationReportViewsQuery: oc
    .route({
      method: 'GET',
      path: '/v3/{name}/participationReportViews:query',
      tags: ['accounts'],
      description:
        'Provides the ability to query (get, filter, and segment) a participation report for a particular account.',
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        name: v.string(),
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
        aggregateBy: v.optional(v.string()),
        filter: v.optional(v.string()),
        pageSize: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        pageToken: v.optional(v.string()),
      }),
    )
    .output(QueryParticipationReportResponseSchema),
  getV3NamePropertyPerformanceReportViewsQuery: oc
    .route({
      method: 'GET',
      path: '/v3/{name}/propertyPerformanceReportViews:query',
      tags: ['accounts'],
      description:
        'Provides the ability to query (get, filter, and segment) a property performance links report for a specific account.',
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        name: v.string(),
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
        aggregateBy: v.optional(v.string()),
        filter: v.optional(v.string()),
        pageSize: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        pageToken: v.optional(v.string()),
      }),
    )
    .output(QueryPropertyPerformanceReportResponseSchema),
  getV3ParentAccountLinks: oc
    .route({
      method: 'GET',
      path: '/v3/{parent}/accountLinks',
      tags: ['accounts'],
      description: 'Returns the account links for a Hotel Center account.',
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        parent: v.string(),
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
    .output(ListAccountLinksResponseSchema),
  postV3ParentAccountLinks: oc
    .route({
      method: 'POST',
      path: '/v3/{parent}/accountLinks',
      tags: ['accounts'],
      description:
        'Creates a new account link between a Hotel Center account and a Google Ads account.',
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        parent: v.string(),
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
        accountLinkTarget: v.optional(AccountLinkTargetSchema),
        googleAdsCustomerName: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Required for CREATE requests. The value representing the Google Ads customer ID in the format `customers/{google_ads_customer_id}`. For example: `customers/0123456789`. Note that the `googleAdsCustomerName` field is not returned in responses to GET requests.',
            ),
          ),
        ),
        name: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The resource name for the account link in the format `accounts/{account_id}/accountLinks/{account_link_id}`.',
            ),
          ),
        ),
        status: v.optional(
          v.pipe(
            v.picklist([
              'ACCOUNT_LINK_STATUS_UNSPECIFIED',
              'ACCOUNT_LINK_STATUS_UNKNOWN',
              'REQUESTED_FROM_HOTEL_CENTER',
              'REQUESTED_FROM_GOOGLE_ADS',
              'APPROVED',
            ]),
            v.description('The current status of the account link.'),
          ),
        ),
      }),
    )
    .output(AccountLinkSchema),
  getV3ParentBrands: oc
    .route({
      method: 'GET',
      path: '/v3/{parent}/brands',
      tags: ['accounts'],
      description: 'Returns the brands for a partner account.',
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        parent: v.string(),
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
    .output(ListBrandsResponseSchema),
  postV3ParentBrands: oc
    .route({
      method: 'POST',
      path: '/v3/{parent}/brands',
      tags: ['accounts'],
      description:
        'Creates a new brand. Because Google detects brands from your existing properties, you only need this operation when you want to configure a brand before you send its properties to Google. Note that it might take a couple of days after your listing feed first provides a brand for the brand to appear.',
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        parent: v.string(),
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
        brandId: v.optional(v.string()),
        activeDisplayNames: v.optional(
          v.pipe(
            v.array(LocalizedTextSchema),
            v.description(
              "Output only. The brand's active display names in all provided languages, only present if the display name is approved for all provided languages.",
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        activeIcon: v.optional(
          v.pipe(
            v.string(),
            v.description(
              "Output only. The brand's active [accounts.icon](/hotels/hotel-prices/api-reference/rest/v3/accounts.icons#resource:-iconresource). The value refers to the icons's resource name in the format `accounts/{account_id}/icons/{icon_id}`. An active icon is one that has been approved.",
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        activeIconUri: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Output only. URL of the active icon, only present when the icon has been approved.',
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        displayNameDisapprovalReason: v.optional(
          v.pipe(
            v.array(DisplayNameDisapprovalReasonSchema),
            v.description(
              "Output only. Display name's disapproval reason. Only applies to display names with the review state 'REJECTED'.",
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        displayNameState: v.optional(
          v.pipe(
            v.picklist(['REVIEW_STATE_UNSPECIFIED', 'REVIEW_STATE_NEW', 'APPROVED', 'REJECTED']),
            v.description(
              "Output only. The brand's display names review state, which applies to all display name language entries. If there are both submitted and active display names, this refers to the submitted display names.",
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        displayNames: v.optional(
          v.pipe(
            v.array(LocalizedTextSchema),
            v.description(
              "Input only. The name Google displays for the brand's properties. Setting the display names is only necessary if you want to override the landing page display name or account-level display name for the brand. Google reviews the display names for appropriate content. When there are multiple languages, Google will only show the display names once Google approves all the languages.",
            ),
          ),
        ),
        icon: v.optional(
          v.pipe(
            v.string(),
            v.description(
              "Input only. The brand's [accounts.icon](/hotels/hotel-prices/api-reference/rest/v3/accounts.icons#resource:-iconresource) identifying the brand's icon. The value refers to the icons's resource name in the format `accounts/{account_id}/icons/{icon_id}`.",
            ),
          ),
        ),
        iconDisapprovalReasons: v.optional(
          v.pipe(
            v.array(
              v.picklist([
                'IMAGE_DISAPPROVAL_REASON_UNSPECIFIED',
                'NOT_LIKE_SITE',
                'OFFENSIVE',
                'LOW_QUALITY',
                'ANIMATED',
                'BAD_BACKGROUND',
                'TEXT_TOO_SMALL',
              ]),
            ),
            v.description(
              "Output only. The icon's disapproval reason(s). Only applies to submitted icons with `REJECTED` state.",
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        iconState: v.optional(
          v.pipe(
            v.picklist(['REVIEW_STATE_UNSPECIFIED', 'REVIEW_STATE_NEW', 'APPROVED', 'REJECTED']),
            v.description(
              "Output only. The brand's icon's review state. If there are both submitted and active icons, this refers to the submitted icon.",
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        name: v.optional(
          v.pipe(
            v.string(),
            v.description(
              "Output only. The resource name for the brand in the format `accounts/{account_id}/brands/{brand_id}`. The `brand_id` corresponds to the partner's brand identifier used for landing page matching and the property-level brand identifier. A default brand is applied to properties that do not have a brand. The `brand_id` of the default brand is `NO_BRAND_ID`. It can be fetched and updated like any configured brand.",
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        propertyCount: v.optional(
          v.pipe(
            v.string(),
            v.description('Output only. The number of properties with the corresponding brand ID.'),
            v.metadata({ readOnly: true }),
          ),
        ),
        submittedDisplayNames: v.optional(
          v.pipe(
            v.array(LocalizedTextSchema),
            v.description(
              "Output only. The brand's submitted display names in all provided languages, only present if the display name is new or rejected for any language.",
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        submittedIcon: v.optional(
          v.pipe(
            v.string(),
            v.description(
              "Output only. The brand's submitted [accounts.icon](/hotels/hotel-prices/api-reference/rest/v3/accounts.icons#resource:-iconresource). The value refers to the icons's resource name in the format `accounts/{account_id}/icons/{icon_id}`. A submitted icon is one that is new or rejected.",
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
      }),
    )
    .output(BrandSchema),
  getV3ParentHotelViews: oc
    .route({
      method: 'GET',
      path: '/v3/{parent}/hotelViews',
      tags: ['accounts'],
      description: 'Returns the list of hotel views.',
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        parent: v.string(),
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
        filter: v.optional(v.string()),
        pageSize: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        pageToken: v.optional(v.string()),
      }),
    )
    .output(ListHotelViewsResponseSchema),
  getV3ParentHotelViewsSummarize: oc
    .route({
      method: 'GET',
      path: '/v3/{parent}/hotelViews:summarize',
      tags: ['accounts'],
      description: 'Returns summarized information about hotels.',
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        parent: v.string(),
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
    .output(SummarizeHotelViewsResponseSchema),
  getV3ParentIcons: oc
    .route({
      method: 'GET',
      path: '/v3/{parent}/icons',
      tags: ['accounts'],
      description: 'Returns the `Icon`s for a partner account.',
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        parent: v.string(),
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
    .output(ListIconsResponseSchema),
  postV3ParentIcons: oc
    .route({
      method: 'POST',
      path: '/v3/{parent}/icons',
      tags: ['accounts'],
      description:
        "Uploads a new icon and starts its review process. Generates an `icon_id` and includes it in the icon's resource name, which is the format `accounts/{account_id}/icons/{icon_id}` Returns HTTP status 400 and doesn't trigger the review process if the icon has any of these conditions: * Image is not in PNG format, or not convertible to PNG format. * Size less than 72 pixels * Size greater than 1200 pixels * Aspect ratio other than 1:1",
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        parent: v.string(),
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
        disapprovalReasons: v.optional(
          v.pipe(
            v.array(
              v.picklist([
                'IMAGE_DISAPPROVAL_REASON_UNSPECIFIED',
                'NOT_LIKE_SITE',
                'OFFENSIVE',
                'LOW_QUALITY',
                'ANIMATED',
                'BAD_BACKGROUND',
                'TEXT_TOO_SMALL',
              ]),
            ),
            v.description(
              "Output only. The icon's disapproval reason(s). Only applies to icons with `REJECTED` state.",
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        iconUri: v.optional(
          v.pipe(
            v.string(),
            v.description(
              "Output only. The approved icon's Google-hosted URI. Only applies to icons with `APPROVED` state.",
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        imageData: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Required. Input only. The icon contents, which must be in PNG format, or convertible to PNG.',
            ),
          ),
        ),
        name: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Required. Output only. The resource name for the icon in the format `accounts/{account_id}/icons/{icon_id}`. Google generates the `icon_id` during the `create` operation. Use the `icon_id` to associate the icon with a brand using the [accounts.brands](/hotels/hotel-prices/api-reference/rest/v3/accounts.brands#resource:-brand) API.',
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        reference: v.optional(
          v.pipe(
            v.string(),
            v.description(
              "Optional. Value for tracking the icon. It could be the primary key to your icon in your system, or the icon's filename. Google does not use this value.",
            ),
          ),
        ),
        state: v.optional(
          v.pipe(
            v.picklist(['STATE_UNSPECIFIED', 'NEW', 'APPROVED', 'REJECTED']),
            v.description("Output only. The icon's current state."),
            v.metadata({ readOnly: true }),
          ),
        ),
      }),
    )
    .output(IconSchema),
  postV3ParentListingsVerify: oc
    .route({
      method: 'POST',
      path: '/v3/{parent}/listings:verify',
      tags: ['accounts'],
      description: 'returns verified listings with data issues and serving eligibilities',
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        parent: v.string(),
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
        xmlListing: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'A listing that follows the XML format specified in https://developers.google.com/hotels/hotel-prices/xml-reference/hotel-list-feed.',
            ),
          ),
        ),
      }),
    )
    .output(VerifyListingsResponseSchema),
  getV3ParentPriceAccuracyViews: oc
    .route({
      method: 'GET',
      path: '/v3/{parent}/priceAccuracyViews',
      tags: ['accounts'],
      description: 'Lists the available price accuracy views.',
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        parent: v.string(),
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
    .output(ListPriceAccuracyViewsResponseSchema),
  getV3ParentPriceAccuracyViewsSummarize: oc
    .route({
      method: 'GET',
      path: '/v3/{parent}/priceAccuracyViews:summarize',
      tags: ['accounts'],
      description: 'Returns the price accuracy summary.',
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        parent: v.string(),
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
    .output(SummarizePriceAccuracyResponseSchema),
  getV3ParentPriceCoverageViews: oc
    .route({
      method: 'GET',
      path: '/v3/{parent}/priceCoverageViews',
      tags: ['accounts'],
      description: 'Returns the entire price coverage history.',
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        parent: v.string(),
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
    .output(ListPriceCoverageViewsResponseSchema),
  getV3ParentPriceCoverageViewsLatest: oc
    .route({
      method: 'GET',
      path: '/v3/{parent}/priceCoverageViews:latest',
      tags: ['accounts'],
      description: 'Returns the latest price coverage view in full detail.',
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        parent: v.string(),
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
    .output(PriceCoverageViewSchema),
  getV3ParentReconciliationReports: oc
    .route({
      method: 'GET',
      path: '/v3/{parent}/reconciliationReports',
      tags: ['accounts'],
      description: 'Returns a list of the names of created reconciliation reports.',
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        parent: v.string(),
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
        endDate: v.optional(v.string()),
        startDate: v.optional(v.string()),
      }),
    )
    .output(ListReconciliationReportsResponseSchema),
  postV3ParentReconciliationReports: oc
    .route({
      method: 'POST',
      path: '/v3/{parent}/reconciliationReports',
      tags: ['accounts'],
      description: 'Creates a reconciliation report and uploads it to Google.',
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        parent: v.string(),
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
        contents: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Required. The contents of the commission report. Report contents must conform to the requirements specified in [Reconciliation reports] (//support.google.com/hotelprices/answer/7019060#creating).',
            ),
          ),
        ),
        fileName: v.optional(
          v.pipe(
            v.string(),
            v.description('Required. Desired filename of the reconciliation report.'),
          ),
        ),
        name: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Resource name in the format `accounts/{account_id}/reconciliationReports/{datetime}~{filename}`. The value for `{datetime}` must be from 0001-01-01T00:00:00 to 9999-12-31T23:59:59 inclusive.',
            ),
          ),
        ),
      }),
    )
    .output(CreateReconciliationReportResponseSchema),
  postV3ParentReconciliationReportsValidate: oc
    .route({
      method: 'POST',
      path: '/v3/{parent}/reconciliationReports:validate',
      tags: ['accounts'],
      description: 'Validates a reconciliation report.',
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        parent: v.string(),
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
        contents: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Required. The contents of the commission report. Report contents must conform to the requirements specified in [Reconciliation reports] (//support.google.com/hotelprices/answer/7019060#creating).',
            ),
          ),
        ),
        fileName: v.optional(
          v.pipe(
            v.string(),
            v.description('Required. Desired filename of the reconciliation report.'),
          ),
        ),
        name: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Resource name in the format `accounts/{account_id}/reconciliationReports/{datetime}~{filename}`. The value for `{datetime}` must be from 0001-01-01T00:00:00 to 9999-12-31T23:59:59 inclusive.',
            ),
          ),
        ),
      }),
    )
    .output(ValidateReconciliationReportResponseSchema),
}
