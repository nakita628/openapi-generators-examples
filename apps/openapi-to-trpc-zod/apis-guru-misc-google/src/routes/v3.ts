import { initTRPC, TRPCError } from '@trpc/server'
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
} from '../components'

const t = initTRPC.create()

export const v3Router = t.router({
  postV3AccountHotelsSetLiveOnGoogle: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        account: z.string(),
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
    .output(SetLiveOnGoogleResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV3Name: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        name: z.string(),
        includeMatchedPrices: z.boolean().exactOptional(),
        includeNonScoring: z.boolean().exactOptional(),
        includePixels: z.boolean().exactOptional(),
      }),
    )
    .output(ReconciliationReportSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV3Name: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        name: z.string(),
      }),
    )
    .output(EmptySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV3Name: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        name: z.string(),
        allowMissing: z.boolean().exactOptional(),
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
    .output(BrandSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV3NameFreeBookingLinksReportViewsQuery: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        name: z.string(),
        aggregateBy: z.string().exactOptional(),
        filter: z.string().exactOptional(),
        pageSize: z.int().exactOptional(),
        pageToken: z.string().exactOptional(),
      }),
    )
    .output(QueryFreeBookingLinksReportResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV3NameParticipationReportViewsQuery: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        name: z.string(),
        aggregateBy: z.string().exactOptional(),
        filter: z.string().exactOptional(),
        pageSize: z.int().exactOptional(),
        pageToken: z.string().exactOptional(),
      }),
    )
    .output(QueryParticipationReportResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV3NamePropertyPerformanceReportViewsQuery: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        name: z.string(),
        aggregateBy: z.string().exactOptional(),
        filter: z.string().exactOptional(),
        pageSize: z.int().exactOptional(),
        pageToken: z.string().exactOptional(),
      }),
    )
    .output(QueryPropertyPerformanceReportResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV3ParentAccountLinks: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        parent: z.string(),
      }),
    )
    .output(ListAccountLinksResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV3ParentAccountLinks: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        parent: z.string(),
        accountLinkTarget: AccountLinkTargetSchema.meta({
          description:
            'Required for CREATE requests. The properties in the Hotel Center account that can be managed using the linked Google Ads account.',
        }).exactOptional(),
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
    .output(AccountLinkSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV3ParentBrands: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        parent: z.string(),
      }),
    )
    .output(ListBrandsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV3ParentBrands: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        parent: z.string(),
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
    .output(BrandSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV3ParentHotelViews: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        parent: z.string(),
        filter: z.string().exactOptional(),
        pageSize: z.int().exactOptional(),
        pageToken: z.string().exactOptional(),
      }),
    )
    .output(ListHotelViewsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV3ParentHotelViewsSummarize: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        parent: z.string(),
      }),
    )
    .output(SummarizeHotelViewsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV3ParentIcons: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        parent: z.string(),
      }),
    )
    .output(ListIconsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV3ParentIcons: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        parent: z.string(),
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
    .output(IconSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV3ParentListingsVerify: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        parent: z.string(),
        xmlListing: z
          .string()
          .meta({
            description:
              'A listing that follows the XML format specified in https://developers.google.com/hotels/hotel-prices/xml-reference/hotel-list-feed.',
          })
          .exactOptional(),
      }),
    )
    .output(VerifyListingsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV3ParentPriceAccuracyViews: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        parent: z.string(),
      }),
    )
    .output(ListPriceAccuracyViewsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV3ParentPriceAccuracyViewsSummarize: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        parent: z.string(),
      }),
    )
    .output(SummarizePriceAccuracyResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV3ParentPriceCoverageViews: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        parent: z.string(),
      }),
    )
    .output(ListPriceCoverageViewsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV3ParentPriceCoverageViewsLatest: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        parent: z.string(),
      }),
    )
    .output(PriceCoverageViewSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV3ParentReconciliationReports: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        parent: z.string(),
        endDate: z.string().exactOptional(),
        startDate: z.string().exactOptional(),
      }),
    )
    .output(ListReconciliationReportsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV3ParentReconciliationReports: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        parent: z.string(),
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
    .output(CreateReconciliationReportResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV3ParentReconciliationReportsValidate: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        parent: z.string(),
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
    .output(ValidateReconciliationReportResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
