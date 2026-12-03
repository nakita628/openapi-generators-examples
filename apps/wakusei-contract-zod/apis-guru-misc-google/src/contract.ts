import { oc } from '@orpc/contract'
import * as z from 'zod'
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
        liveOnGoogle: z
          .boolean()
          .meta({
            description:
              'Required. Whether the property will show on Google. When true, Google will show the properties if their integration is complete and the property is available. When false, Google will never show the properties.',
          })
          .exactOptional(),
        partnerHotelIds: z
          .array(z.string())
          .meta({
            description:
              'Required. Identifies the properties to update with the liveOnGoogle setting.',
          })
          .exactOptional(),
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
        includeMatchedPrices: z.stringbool().exactOptional(),
        includeNonScoring: z.stringbool().exactOptional(),
        includePixels: z.stringbool().exactOptional(),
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
        allowMissing: z.stringbool().exactOptional(),
        updateMask: z.string().exactOptional(),
        activeDisplayNames: z
          .array(LocalizedTextSchema)
          .meta({
            description:
              "Output only. The brand's active display names in all provided languages, only present if the display name is approved for all provided languages.",
            readOnly: true,
          })
          .exactOptional(),
        activeIcon: z
          .string()
          .meta({
            description:
              "Output only. The brand's active [accounts.icon](/hotels/hotel-prices/api-reference/rest/v3/accounts.icons#resource:-iconresource). The value refers to the icons's resource name in the format `accounts/{account_id}/icons/{icon_id}`. An active icon is one that has been approved.",
            readOnly: true,
          })
          .exactOptional(),
        activeIconUri: z
          .string()
          .meta({
            description:
              'Output only. URL of the active icon, only present when the icon has been approved.',
            readOnly: true,
          })
          .exactOptional(),
        displayNameDisapprovalReason: z
          .array(DisplayNameDisapprovalReasonSchema)
          .meta({
            description:
              "Output only. Display name's disapproval reason. Only applies to display names with the review state 'REJECTED'.",
            readOnly: true,
          })
          .exactOptional(),
        displayNameState: z
          .enum(['REVIEW_STATE_UNSPECIFIED', 'REVIEW_STATE_NEW', 'APPROVED', 'REJECTED'])
          .meta({
            description:
              "Output only. The brand's display names review state, which applies to all display name language entries. If there are both submitted and active display names, this refers to the submitted display names.",
            readOnly: true,
          })
          .exactOptional(),
        displayNames: z
          .array(LocalizedTextSchema)
          .meta({
            description:
              "Input only. The name Google displays for the brand's properties. Setting the display names is only necessary if you want to override the landing page display name or account-level display name for the brand. Google reviews the display names for appropriate content. When there are multiple languages, Google will only show the display names once Google approves all the languages.",
          })
          .exactOptional(),
        icon: z
          .string()
          .meta({
            description:
              "Input only. The brand's [accounts.icon](/hotels/hotel-prices/api-reference/rest/v3/accounts.icons#resource:-iconresource) identifying the brand's icon. The value refers to the icons's resource name in the format `accounts/{account_id}/icons/{icon_id}`.",
          })
          .exactOptional(),
        iconDisapprovalReasons: z
          .array(
            z.enum([
              'IMAGE_DISAPPROVAL_REASON_UNSPECIFIED',
              'NOT_LIKE_SITE',
              'OFFENSIVE',
              'LOW_QUALITY',
              'ANIMATED',
              'BAD_BACKGROUND',
              'TEXT_TOO_SMALL',
            ]),
          )
          .meta({
            description:
              "Output only. The icon's disapproval reason(s). Only applies to submitted icons with `REJECTED` state.",
            readOnly: true,
          })
          .exactOptional(),
        iconState: z
          .enum(['REVIEW_STATE_UNSPECIFIED', 'REVIEW_STATE_NEW', 'APPROVED', 'REJECTED'])
          .meta({
            description:
              "Output only. The brand's icon's review state. If there are both submitted and active icons, this refers to the submitted icon.",
            readOnly: true,
          })
          .exactOptional(),
        propertyCount: z
          .string()
          .meta({
            description: 'Output only. The number of properties with the corresponding brand ID.',
            readOnly: true,
          })
          .exactOptional(),
        submittedDisplayNames: z
          .array(LocalizedTextSchema)
          .meta({
            description:
              "Output only. The brand's submitted display names in all provided languages, only present if the display name is new or rejected for any language.",
            readOnly: true,
          })
          .exactOptional(),
        submittedIcon: z
          .string()
          .meta({
            description:
              "Output only. The brand's submitted [accounts.icon](/hotels/hotel-prices/api-reference/rest/v3/accounts.icons#resource:-iconresource). The value refers to the icons's resource name in the format `accounts/{account_id}/icons/{icon_id}`. A submitted icon is one that is new or rejected.",
            readOnly: true,
          })
          .exactOptional(),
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
        aggregateBy: z.string().exactOptional(),
        filter: z.string().exactOptional(),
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
        aggregateBy: z.string().exactOptional(),
        filter: z.string().exactOptional(),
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
        aggregateBy: z.string().exactOptional(),
        filter: z.string().exactOptional(),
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
        accountLinkTarget: AccountLinkTargetSchema.exactOptional(),
        googleAdsCustomerName: z
          .string()
          .meta({
            description:
              'Required for CREATE requests. The value representing the Google Ads customer ID in the format `customers/{google_ads_customer_id}`. For example: `customers/0123456789`. Note that the `googleAdsCustomerName` field is not returned in responses to GET requests.',
          })
          .exactOptional(),
        name: z
          .string()
          .meta({
            description:
              'The resource name for the account link in the format `accounts/{account_id}/accountLinks/{account_link_id}`.',
          })
          .exactOptional(),
        status: z
          .enum([
            'ACCOUNT_LINK_STATUS_UNSPECIFIED',
            'ACCOUNT_LINK_STATUS_UNKNOWN',
            'REQUESTED_FROM_HOTEL_CENTER',
            'REQUESTED_FROM_GOOGLE_ADS',
            'APPROVED',
          ])
          .meta({ description: 'The current status of the account link.' })
          .exactOptional(),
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
        brandId: z.string().exactOptional(),
        activeDisplayNames: z
          .array(LocalizedTextSchema)
          .meta({
            description:
              "Output only. The brand's active display names in all provided languages, only present if the display name is approved for all provided languages.",
            readOnly: true,
          })
          .exactOptional(),
        activeIcon: z
          .string()
          .meta({
            description:
              "Output only. The brand's active [accounts.icon](/hotels/hotel-prices/api-reference/rest/v3/accounts.icons#resource:-iconresource). The value refers to the icons's resource name in the format `accounts/{account_id}/icons/{icon_id}`. An active icon is one that has been approved.",
            readOnly: true,
          })
          .exactOptional(),
        activeIconUri: z
          .string()
          .meta({
            description:
              'Output only. URL of the active icon, only present when the icon has been approved.',
            readOnly: true,
          })
          .exactOptional(),
        displayNameDisapprovalReason: z
          .array(DisplayNameDisapprovalReasonSchema)
          .meta({
            description:
              "Output only. Display name's disapproval reason. Only applies to display names with the review state 'REJECTED'.",
            readOnly: true,
          })
          .exactOptional(),
        displayNameState: z
          .enum(['REVIEW_STATE_UNSPECIFIED', 'REVIEW_STATE_NEW', 'APPROVED', 'REJECTED'])
          .meta({
            description:
              "Output only. The brand's display names review state, which applies to all display name language entries. If there are both submitted and active display names, this refers to the submitted display names.",
            readOnly: true,
          })
          .exactOptional(),
        displayNames: z
          .array(LocalizedTextSchema)
          .meta({
            description:
              "Input only. The name Google displays for the brand's properties. Setting the display names is only necessary if you want to override the landing page display name or account-level display name for the brand. Google reviews the display names for appropriate content. When there are multiple languages, Google will only show the display names once Google approves all the languages.",
          })
          .exactOptional(),
        icon: z
          .string()
          .meta({
            description:
              "Input only. The brand's [accounts.icon](/hotels/hotel-prices/api-reference/rest/v3/accounts.icons#resource:-iconresource) identifying the brand's icon. The value refers to the icons's resource name in the format `accounts/{account_id}/icons/{icon_id}`.",
          })
          .exactOptional(),
        iconDisapprovalReasons: z
          .array(
            z.enum([
              'IMAGE_DISAPPROVAL_REASON_UNSPECIFIED',
              'NOT_LIKE_SITE',
              'OFFENSIVE',
              'LOW_QUALITY',
              'ANIMATED',
              'BAD_BACKGROUND',
              'TEXT_TOO_SMALL',
            ]),
          )
          .meta({
            description:
              "Output only. The icon's disapproval reason(s). Only applies to submitted icons with `REJECTED` state.",
            readOnly: true,
          })
          .exactOptional(),
        iconState: z
          .enum(['REVIEW_STATE_UNSPECIFIED', 'REVIEW_STATE_NEW', 'APPROVED', 'REJECTED'])
          .meta({
            description:
              "Output only. The brand's icon's review state. If there are both submitted and active icons, this refers to the submitted icon.",
            readOnly: true,
          })
          .exactOptional(),
        name: z
          .string()
          .meta({
            description:
              "Output only. The resource name for the brand in the format `accounts/{account_id}/brands/{brand_id}`. The `brand_id` corresponds to the partner's brand identifier used for landing page matching and the property-level brand identifier. A default brand is applied to properties that do not have a brand. The `brand_id` of the default brand is `NO_BRAND_ID`. It can be fetched and updated like any configured brand.",
            readOnly: true,
          })
          .exactOptional(),
        propertyCount: z
          .string()
          .meta({
            description: 'Output only. The number of properties with the corresponding brand ID.',
            readOnly: true,
          })
          .exactOptional(),
        submittedDisplayNames: z
          .array(LocalizedTextSchema)
          .meta({
            description:
              "Output only. The brand's submitted display names in all provided languages, only present if the display name is new or rejected for any language.",
            readOnly: true,
          })
          .exactOptional(),
        submittedIcon: z
          .string()
          .meta({
            description:
              "Output only. The brand's submitted [accounts.icon](/hotels/hotel-prices/api-reference/rest/v3/accounts.icons#resource:-iconresource). The value refers to the icons's resource name in the format `accounts/{account_id}/icons/{icon_id}`. A submitted icon is one that is new or rejected.",
            readOnly: true,
          })
          .exactOptional(),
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
        filter: z.string().exactOptional(),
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
        disapprovalReasons: z
          .array(
            z.enum([
              'IMAGE_DISAPPROVAL_REASON_UNSPECIFIED',
              'NOT_LIKE_SITE',
              'OFFENSIVE',
              'LOW_QUALITY',
              'ANIMATED',
              'BAD_BACKGROUND',
              'TEXT_TOO_SMALL',
            ]),
          )
          .meta({
            description:
              "Output only. The icon's disapproval reason(s). Only applies to icons with `REJECTED` state.",
            readOnly: true,
          })
          .exactOptional(),
        iconUri: z
          .string()
          .meta({
            description:
              "Output only. The approved icon's Google-hosted URI. Only applies to icons with `APPROVED` state.",
            readOnly: true,
          })
          .exactOptional(),
        imageData: z
          .string()
          .meta({
            description:
              'Required. Input only. The icon contents, which must be in PNG format, or convertible to PNG.',
          })
          .exactOptional(),
        name: z
          .string()
          .meta({
            description:
              'Required. Output only. The resource name for the icon in the format `accounts/{account_id}/icons/{icon_id}`. Google generates the `icon_id` during the `create` operation. Use the `icon_id` to associate the icon with a brand using the [accounts.brands](/hotels/hotel-prices/api-reference/rest/v3/accounts.brands#resource:-brand) API.',
            readOnly: true,
          })
          .exactOptional(),
        reference: z
          .string()
          .meta({
            description:
              "Optional. Value for tracking the icon. It could be the primary key to your icon in your system, or the icon's filename. Google does not use this value.",
          })
          .exactOptional(),
        state: z
          .enum(['STATE_UNSPECIFIED', 'NEW', 'APPROVED', 'REJECTED'])
          .meta({ description: "Output only. The icon's current state.", readOnly: true })
          .exactOptional(),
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
        xmlListing: z
          .string()
          .meta({
            description:
              'A listing that follows the XML format specified in https://developers.google.com/hotels/hotel-prices/xml-reference/hotel-list-feed.',
          })
          .exactOptional(),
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
        endDate: z.string().exactOptional(),
        startDate: z.string().exactOptional(),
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
        contents: z
          .string()
          .meta({
            description:
              'Required. The contents of the commission report. Report contents must conform to the requirements specified in [Reconciliation reports] (//support.google.com/hotelprices/answer/7019060#creating).',
          })
          .exactOptional(),
        fileName: z
          .string()
          .meta({ description: 'Required. Desired filename of the reconciliation report.' })
          .exactOptional(),
        name: z
          .string()
          .meta({
            description:
              'Resource name in the format `accounts/{account_id}/reconciliationReports/{datetime}~{filename}`. The value for `{datetime}` must be from 0001-01-01T00:00:00 to 9999-12-31T23:59:59 inclusive.',
          })
          .exactOptional(),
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
        contents: z
          .string()
          .meta({
            description:
              'Required. The contents of the commission report. Report contents must conform to the requirements specified in [Reconciliation reports] (//support.google.com/hotelprices/answer/7019060#creating).',
          })
          .exactOptional(),
        fileName: z
          .string()
          .meta({ description: 'Required. Desired filename of the reconciliation report.' })
          .exactOptional(),
        name: z
          .string()
          .meta({
            description:
              'Resource name in the format `accounts/{account_id}/reconciliationReports/{datetime}~{filename}`. The value for `{datetime}` must be from 0001-01-01T00:00:00 to 9999-12-31T23:59:59 inclusive.',
          })
          .exactOptional(),
      }),
    )
    .output(ValidateReconciliationReportResponseSchema),
}
