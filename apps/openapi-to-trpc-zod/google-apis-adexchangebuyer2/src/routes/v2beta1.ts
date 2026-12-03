import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  AbsoluteDateRangeSchema,
  AdTechnologyProvidersSchema,
  BuyerSchema,
  ClientSchema,
  ClientUserInvitationSchema,
  ClientUserSchema,
  ContactInformationSchema,
  CorrectionSchema,
  CreativeDealAssociationSchema,
  CreativeSchema,
  DealSchema,
  EmptySchema,
  FilterSetSchema,
  HtmlContentSchema,
  ListBidMetricsResponseSchema,
  ListBidResponseErrorsResponseSchema,
  ListBidResponsesWithoutBidsResponseSchema,
  ListClientUserInvitationsResponseSchema,
  ListClientUsersResponseSchema,
  ListClientsResponseSchema,
  ListCreativeStatusBreakdownByCreativeResponseSchema,
  ListCreativeStatusBreakdownByDetailResponseSchema,
  ListCreativesResponseSchema,
  ListDealAssociationsResponseSchema,
  ListFilterSetsResponseSchema,
  ListFilteredBidRequestsResponseSchema,
  ListFilteredBidsResponseSchema,
  ListImpressionMetricsResponseSchema,
  ListLosingBidsResponseSchema,
  ListNonBillableWinningBidsResponseSchema,
  ListProductsResponseSchema,
  ListProposalsResponseSchema,
  ListPublisherProfilesResponseSchema,
  NativeContentSchema,
  NoteSchema,
  PrivateDataSchema,
  ProductSchema,
  ProposalSchema,
  PublisherProfileSchema,
  RealtimeTimeRangeSchema,
  RelativeDateRangeSchema,
  SellerSchema,
  ServingRestrictionSchema,
  VideoContentSchema,
} from '../components'

const t = initTRPC.create()

export const v2beta1Router = t.router({
  getV2beta1AccountsAccountIdClients: t.procedure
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
        accountId: z.string(),
        pageSize: z.int().exactOptional(),
        pageToken: z.string().exactOptional(),
        partnerClientId: z.string().exactOptional(),
      }),
    )
    .output(ListClientsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2beta1AccountsAccountIdClients: t.procedure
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
        accountId: z.string(),
        clientAccountId: z
          .string()
          .meta({
            description:
              'The globally-unique numerical ID of the client. The value of this field is ignored in create and update operations.',
          })
          .exactOptional(),
        clientName: z
          .string()
          .meta({
            description:
              'Name used to represent this client to publishers. You may have multiple clients that map to the same entity, but for each client the combination of `clientName` and entity must be unique. You can specify this field as empty. Maximum length of 255 characters is allowed.',
          })
          .exactOptional(),
        entityId: z
          .string()
          .meta({
            description:
              'Numerical identifier of the client entity. The entity can be an advertiser, a brand, or an agency. This identifier is unique among all the entities with the same type. The value of this field is ignored if the entity type is not provided. A list of all known advertisers with their identifiers is available in the [advertisers.txt](https://storage.googleapis.com/adx-rtb-dictionaries/advertisers.txt) file. A list of all known brands with their identifiers is available in the [brands.txt](https://storage.googleapis.com/adx-rtb-dictionaries/brands.txt) file. A list of all known agencies with their identifiers is available in the [agencies.txt](https://storage.googleapis.com/adx-rtb-dictionaries/agencies.txt) file.',
          })
          .exactOptional(),
        entityName: z
          .string()
          .meta({
            description:
              'The name of the entity. This field is automatically fetched based on the type and ID. The value of this field is ignored in create and update operations.',
          })
          .exactOptional(),
        entityType: z
          .enum([
            'ENTITY_TYPE_UNSPECIFIED',
            'ADVERTISER',
            'BRAND',
            'AGENCY',
            'ENTITY_TYPE_UNCLASSIFIED',
          ])
          .meta({
            description:
              'An optional field for specifying the type of the client entity: `ADVERTISER`, `BRAND`, or `AGENCY`.',
          })
          .exactOptional(),
        partnerClientId: z
          .string()
          .meta({
            description:
              'Optional arbitrary unique identifier of this client buyer from the standpoint of its Ad Exchange sponsor buyer. This field can be used to associate a client buyer with the identifier in the namespace of its sponsor buyer, lookup client buyers by that identifier and verify whether an Ad Exchange counterpart of a given client buyer already exists. If present, must be unique among all the client buyers for its Ad Exchange sponsor buyer.',
          })
          .exactOptional(),
        role: z
          .enum([
            'CLIENT_ROLE_UNSPECIFIED',
            'CLIENT_DEAL_VIEWER',
            'CLIENT_DEAL_NEGOTIATOR',
            'CLIENT_DEAL_APPROVER',
          ])
          .meta({
            description:
              'The role which is assigned to the client buyer. Each role implies a set of permissions granted to the client. Must be one of `CLIENT_DEAL_VIEWER`, `CLIENT_DEAL_NEGOTIATOR` or `CLIENT_DEAL_APPROVER`.',
          })
          .exactOptional(),
        status: z
          .enum(['CLIENT_STATUS_UNSPECIFIED', 'DISABLED', 'ACTIVE'])
          .meta({ description: 'The status of the client buyer.' })
          .exactOptional(),
        visibleToSeller: z
          .boolean()
          .meta({ description: 'Whether the client buyer will be visible to sellers.' })
          .exactOptional(),
      }),
    )
    .output(ClientSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2beta1AccountsAccountIdClientsClientAccountId: t.procedure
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
        accountId: z.string(),
        clientAccountId: z.string(),
      }),
    )
    .output(ClientSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV2beta1AccountsAccountIdClientsClientAccountId: t.procedure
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
        accountId: z.string(),
        clientAccountId: z.string(),
        clientName: z
          .string()
          .meta({
            description:
              'Name used to represent this client to publishers. You may have multiple clients that map to the same entity, but for each client the combination of `clientName` and entity must be unique. You can specify this field as empty. Maximum length of 255 characters is allowed.',
          })
          .exactOptional(),
        entityId: z
          .string()
          .meta({
            description:
              'Numerical identifier of the client entity. The entity can be an advertiser, a brand, or an agency. This identifier is unique among all the entities with the same type. The value of this field is ignored if the entity type is not provided. A list of all known advertisers with their identifiers is available in the [advertisers.txt](https://storage.googleapis.com/adx-rtb-dictionaries/advertisers.txt) file. A list of all known brands with their identifiers is available in the [brands.txt](https://storage.googleapis.com/adx-rtb-dictionaries/brands.txt) file. A list of all known agencies with their identifiers is available in the [agencies.txt](https://storage.googleapis.com/adx-rtb-dictionaries/agencies.txt) file.',
          })
          .exactOptional(),
        entityName: z
          .string()
          .meta({
            description:
              'The name of the entity. This field is automatically fetched based on the type and ID. The value of this field is ignored in create and update operations.',
          })
          .exactOptional(),
        entityType: z
          .enum([
            'ENTITY_TYPE_UNSPECIFIED',
            'ADVERTISER',
            'BRAND',
            'AGENCY',
            'ENTITY_TYPE_UNCLASSIFIED',
          ])
          .meta({
            description:
              'An optional field for specifying the type of the client entity: `ADVERTISER`, `BRAND`, or `AGENCY`.',
          })
          .exactOptional(),
        partnerClientId: z
          .string()
          .meta({
            description:
              'Optional arbitrary unique identifier of this client buyer from the standpoint of its Ad Exchange sponsor buyer. This field can be used to associate a client buyer with the identifier in the namespace of its sponsor buyer, lookup client buyers by that identifier and verify whether an Ad Exchange counterpart of a given client buyer already exists. If present, must be unique among all the client buyers for its Ad Exchange sponsor buyer.',
          })
          .exactOptional(),
        role: z
          .enum([
            'CLIENT_ROLE_UNSPECIFIED',
            'CLIENT_DEAL_VIEWER',
            'CLIENT_DEAL_NEGOTIATOR',
            'CLIENT_DEAL_APPROVER',
          ])
          .meta({
            description:
              'The role which is assigned to the client buyer. Each role implies a set of permissions granted to the client. Must be one of `CLIENT_DEAL_VIEWER`, `CLIENT_DEAL_NEGOTIATOR` or `CLIENT_DEAL_APPROVER`.',
          })
          .exactOptional(),
        status: z
          .enum(['CLIENT_STATUS_UNSPECIFIED', 'DISABLED', 'ACTIVE'])
          .meta({ description: 'The status of the client buyer.' })
          .exactOptional(),
        visibleToSeller: z
          .boolean()
          .meta({ description: 'Whether the client buyer will be visible to sellers.' })
          .exactOptional(),
      }),
    )
    .output(ClientSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2beta1AccountsAccountIdClientsClientAccountIdInvitations: t.procedure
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
        accountId: z.string(),
        clientAccountId: z.string(),
        pageSize: z.int().exactOptional(),
        pageToken: z.string().exactOptional(),
      }),
    )
    .output(ListClientUserInvitationsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2beta1AccountsAccountIdClientsClientAccountIdInvitations: t.procedure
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
        accountId: z.string(),
        clientAccountId: z.string(),
        email: z
          .string()
          .meta({
            description:
              'The email address to which the invitation is sent. Email addresses should be unique among all client users under each sponsor buyer.',
          })
          .exactOptional(),
        invitationId: z
          .string()
          .meta({
            description:
              'The unique numerical ID of the invitation that is sent to the user. The value of this field is ignored in create operations.',
          })
          .exactOptional(),
      }),
    )
    .output(ClientUserInvitationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2beta1AccountsAccountIdClientsClientAccountIdInvitationsInvitationId: t.procedure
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
        accountId: z.string(),
        clientAccountId: z.string(),
        invitationId: z.string(),
      }),
    )
    .output(ClientUserInvitationSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2beta1AccountsAccountIdClientsClientAccountIdUsers: t.procedure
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
        accountId: z.string(),
        clientAccountId: z.string(),
        pageSize: z.int().exactOptional(),
        pageToken: z.string().exactOptional(),
      }),
    )
    .output(ListClientUsersResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2beta1AccountsAccountIdClientsClientAccountIdUsersUserId: t.procedure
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
        accountId: z.string(),
        clientAccountId: z.string(),
        userId: z.string(),
      }),
    )
    .output(ClientUserSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV2beta1AccountsAccountIdClientsClientAccountIdUsersUserId: t.procedure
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
        accountId: z.string(),
        clientAccountId: z.string(),
        userId: z.string(),
        email: z
          .string()
          .meta({
            description:
              "User's email address. The value of this field is ignored in an update operation.",
          })
          .exactOptional(),
        status: z
          .enum(['USER_STATUS_UNSPECIFIED', 'PENDING', 'ACTIVE', 'DISABLED'])
          .meta({ description: 'The status of the client user.' })
          .exactOptional(),
      }),
    )
    .output(ClientUserSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2beta1AccountsAccountIdCreatives: t.procedure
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
        accountId: z.string(),
        pageSize: z.int().exactOptional(),
        pageToken: z.string().exactOptional(),
        query: z.string().exactOptional(),
      }),
    )
    .output(ListCreativesResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2beta1AccountsAccountIdCreatives: t.procedure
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
        accountId: z.string(),
        duplicateIdMode: z.enum(['NO_DUPLICATES', 'FORCE_ENABLE_DUPLICATE_IDS']).exactOptional(),
        adChoicesDestinationUrl: z
          .string()
          .meta({ description: 'The link to AdChoices destination page.' })
          .exactOptional(),
        adTechnologyProviders: AdTechnologyProvidersSchema.meta({
          description: 'Output only. The detected ad technology providers.',
        }).exactOptional(),
        advertiserName: z
          .string()
          .meta({ description: 'The name of the company being advertised in the creative.' })
          .exactOptional(),
        agencyId: z
          .string()
          .meta({ description: 'The agency ID for this creative.' })
          .exactOptional(),
        apiUpdateTime: z
          .string()
          .meta({
            description: 'Output only. The last update timestamp of the creative through the API.',
          })
          .exactOptional(),
        attributes: z
          .array(
            z.enum([
              'ATTRIBUTE_UNSPECIFIED',
              'IMAGE_RICH_MEDIA',
              'ADOBE_FLASH_FLV',
              'IS_TAGGED',
              'IS_COOKIE_TARGETED',
              'IS_USER_INTEREST_TARGETED',
              'EXPANDING_DIRECTION_NONE',
              'EXPANDING_DIRECTION_UP',
              'EXPANDING_DIRECTION_DOWN',
              'EXPANDING_DIRECTION_LEFT',
              'EXPANDING_DIRECTION_RIGHT',
              'EXPANDING_DIRECTION_UP_LEFT',
              'EXPANDING_DIRECTION_UP_RIGHT',
              'EXPANDING_DIRECTION_DOWN_LEFT',
              'EXPANDING_DIRECTION_DOWN_RIGHT',
              'CREATIVE_TYPE_HTML',
              'CREATIVE_TYPE_VAST_VIDEO',
              'EXPANDING_DIRECTION_UP_OR_DOWN',
              'EXPANDING_DIRECTION_LEFT_OR_RIGHT',
              'EXPANDING_DIRECTION_ANY_DIAGONAL',
              'EXPANDING_ACTION_ROLLOVER_TO_EXPAND',
              'INSTREAM_VAST_VIDEO_TYPE_VPAID_FLASH',
              'RICH_MEDIA_CAPABILITY_TYPE_MRAID',
              'RICH_MEDIA_CAPABILITY_TYPE_FLASH',
              'RICH_MEDIA_CAPABILITY_TYPE_HTML5',
              'SKIPPABLE_INSTREAM_VIDEO',
              'RICH_MEDIA_CAPABILITY_TYPE_SSL',
              'RICH_MEDIA_CAPABILITY_TYPE_NON_SSL',
              'RICH_MEDIA_CAPABILITY_TYPE_INTERSTITIAL',
              'NON_SKIPPABLE_INSTREAM_VIDEO',
              'NATIVE_ELIGIBILITY_ELIGIBLE',
              'NON_VPAID',
              'NATIVE_ELIGIBILITY_NOT_ELIGIBLE',
              'ANY_INTERSTITIAL',
              'NON_INTERSTITIAL',
              'IN_BANNER_VIDEO',
              'RENDERING_SIZELESS_ADX',
              'OMSDK_1_0',
            ]),
          )
          .meta({
            description:
              'All attributes for the ads that may be shown from this creative. Can be used to filter the response of the creatives.list method.',
          })
          .exactOptional(),
        clickThroughUrls: z
          .array(z.string())
          .meta({ description: 'The set of destination URLs for the creative.' })
          .exactOptional(),
        corrections: z
          .array(CorrectionSchema)
          .meta({
            description: 'Output only. Shows any corrections that were applied to this creative.',
          })
          .exactOptional(),
        creativeId: z
          .string()
          .meta({
            description:
              'The buyer-defined creative ID of this creative. Can be used to filter the response of the creatives.list method.',
          })
          .exactOptional(),
        dealsStatus: z
          .enum([
            'STATUS_UNSPECIFIED',
            'NOT_CHECKED',
            'CONDITIONALLY_APPROVED',
            'APPROVED',
            'DISAPPROVED',
            'PENDING_REVIEW',
            'STATUS_TYPE_UNSPECIFIED',
          ])
          .meta({
            description:
              "Output only. The top-level deals status of this creative. If disapproved, an entry for 'auctionType=DIRECT_DEALS' (or 'ALL') in serving_restrictions will also exist. Note that this may be nuanced with other contextual restrictions, in which case, it may be preferable to read from serving_restrictions directly. Can be used to filter the response of the creatives.list method.",
          })
          .exactOptional(),
        declaredClickThroughUrls: z
          .array(z.string())
          .meta({ description: 'The set of declared destination URLs for the creative.' })
          .exactOptional(),
        detectedAdvertiserIds: z
          .array(z.string())
          .meta({ description: 'Output only. Detected advertiser IDs, if any.' })
          .exactOptional(),
        detectedDomains: z
          .array(z.string())
          .meta({ description: 'Output only. The detected domains for this creative.' })
          .exactOptional(),
        detectedLanguages: z
          .array(z.string())
          .meta({
            description:
              'Output only. The detected languages for this creative. The order is arbitrary. The codes are 2 or 5 characters and are documented at https://developers.google.com/adwords/api/docs/appendix/languagecodes.',
          })
          .exactOptional(),
        detectedProductCategories: z
          .array(z.int32())
          .meta({
            description:
              'Output only. Detected product categories, if any. See the ad-product-categories.txt file in the technical documentation for a list of IDs.',
          })
          .exactOptional(),
        detectedSensitiveCategories: z
          .array(z.int32())
          .meta({
            description:
              'Output only. Detected sensitive categories, if any. See the ad-sensitive-categories.txt file in the technical documentation for a list of IDs. You should use these IDs along with the excluded-sensitive-category field in the bid request to filter your bids.',
          })
          .exactOptional(),
        html: HtmlContentSchema.meta({ description: 'An HTML creative.' }).exactOptional(),
        impressionTrackingUrls: z
          .array(z.string())
          .meta({ description: 'The set of URLs to be called to record an impression.' })
          .exactOptional(),
        native: NativeContentSchema.meta({ description: 'A native creative.' }).exactOptional(),
        openAuctionStatus: z
          .enum([
            'STATUS_UNSPECIFIED',
            'NOT_CHECKED',
            'CONDITIONALLY_APPROVED',
            'APPROVED',
            'DISAPPROVED',
            'PENDING_REVIEW',
            'STATUS_TYPE_UNSPECIFIED',
          ])
          .meta({
            description:
              "Output only. The top-level open auction status of this creative. If disapproved, an entry for 'auctionType = OPEN_AUCTION' (or 'ALL') in serving_restrictions will also exist. Note that this may be nuanced with other contextual restrictions, in which case, it may be preferable to read from serving_restrictions directly. Can be used to filter the response of the creatives.list method.",
          })
          .exactOptional(),
        restrictedCategories: z
          .array(z.enum(['NO_RESTRICTED_CATEGORIES', 'ALCOHOL']))
          .meta({
            description:
              'All restricted categories for the ads that may be shown from this creative.',
          })
          .exactOptional(),
        servingRestrictions: z
          .array(ServingRestrictionSchema)
          .meta({
            description:
              'Output only. The granular status of this ad in specific contexts. A context here relates to where something ultimately serves (for example, a physical location, a platform, an HTTPS versus HTTP request, or the type of auction).',
          })
          .exactOptional(),
        vendorIds: z
          .array(z.int32())
          .meta({
            description:
              'All vendor IDs for the ads that may be shown from this creative. See https://storage.googleapis.com/adx-rtb-dictionaries/vendors.txt for possible values.',
          })
          .exactOptional(),
        version: z
          .int32()
          .meta({ description: 'Output only. The version of this creative.' })
          .exactOptional(),
        video: VideoContentSchema.meta({ description: 'A video creative.' }).exactOptional(),
      }),
    )
    .output(CreativeSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2beta1AccountsAccountIdCreativesCreativeId: t.procedure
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
        accountId: z.string(),
        creativeId: z.string(),
      }),
    )
    .output(CreativeSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV2beta1AccountsAccountIdCreativesCreativeId: t.procedure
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
        accountId: z.string(),
        creativeId: z.string(),
        adChoicesDestinationUrl: z
          .string()
          .meta({ description: 'The link to AdChoices destination page.' })
          .exactOptional(),
        adTechnologyProviders: AdTechnologyProvidersSchema.meta({
          description: 'Output only. The detected ad technology providers.',
        }).exactOptional(),
        advertiserName: z
          .string()
          .meta({ description: 'The name of the company being advertised in the creative.' })
          .exactOptional(),
        agencyId: z
          .string()
          .meta({ description: 'The agency ID for this creative.' })
          .exactOptional(),
        apiUpdateTime: z
          .string()
          .meta({
            description: 'Output only. The last update timestamp of the creative through the API.',
          })
          .exactOptional(),
        attributes: z
          .array(
            z.enum([
              'ATTRIBUTE_UNSPECIFIED',
              'IMAGE_RICH_MEDIA',
              'ADOBE_FLASH_FLV',
              'IS_TAGGED',
              'IS_COOKIE_TARGETED',
              'IS_USER_INTEREST_TARGETED',
              'EXPANDING_DIRECTION_NONE',
              'EXPANDING_DIRECTION_UP',
              'EXPANDING_DIRECTION_DOWN',
              'EXPANDING_DIRECTION_LEFT',
              'EXPANDING_DIRECTION_RIGHT',
              'EXPANDING_DIRECTION_UP_LEFT',
              'EXPANDING_DIRECTION_UP_RIGHT',
              'EXPANDING_DIRECTION_DOWN_LEFT',
              'EXPANDING_DIRECTION_DOWN_RIGHT',
              'CREATIVE_TYPE_HTML',
              'CREATIVE_TYPE_VAST_VIDEO',
              'EXPANDING_DIRECTION_UP_OR_DOWN',
              'EXPANDING_DIRECTION_LEFT_OR_RIGHT',
              'EXPANDING_DIRECTION_ANY_DIAGONAL',
              'EXPANDING_ACTION_ROLLOVER_TO_EXPAND',
              'INSTREAM_VAST_VIDEO_TYPE_VPAID_FLASH',
              'RICH_MEDIA_CAPABILITY_TYPE_MRAID',
              'RICH_MEDIA_CAPABILITY_TYPE_FLASH',
              'RICH_MEDIA_CAPABILITY_TYPE_HTML5',
              'SKIPPABLE_INSTREAM_VIDEO',
              'RICH_MEDIA_CAPABILITY_TYPE_SSL',
              'RICH_MEDIA_CAPABILITY_TYPE_NON_SSL',
              'RICH_MEDIA_CAPABILITY_TYPE_INTERSTITIAL',
              'NON_SKIPPABLE_INSTREAM_VIDEO',
              'NATIVE_ELIGIBILITY_ELIGIBLE',
              'NON_VPAID',
              'NATIVE_ELIGIBILITY_NOT_ELIGIBLE',
              'ANY_INTERSTITIAL',
              'NON_INTERSTITIAL',
              'IN_BANNER_VIDEO',
              'RENDERING_SIZELESS_ADX',
              'OMSDK_1_0',
            ]),
          )
          .meta({
            description:
              'All attributes for the ads that may be shown from this creative. Can be used to filter the response of the creatives.list method.',
          })
          .exactOptional(),
        clickThroughUrls: z
          .array(z.string())
          .meta({ description: 'The set of destination URLs for the creative.' })
          .exactOptional(),
        corrections: z
          .array(CorrectionSchema)
          .meta({
            description: 'Output only. Shows any corrections that were applied to this creative.',
          })
          .exactOptional(),
        dealsStatus: z
          .enum([
            'STATUS_UNSPECIFIED',
            'NOT_CHECKED',
            'CONDITIONALLY_APPROVED',
            'APPROVED',
            'DISAPPROVED',
            'PENDING_REVIEW',
            'STATUS_TYPE_UNSPECIFIED',
          ])
          .meta({
            description:
              "Output only. The top-level deals status of this creative. If disapproved, an entry for 'auctionType=DIRECT_DEALS' (or 'ALL') in serving_restrictions will also exist. Note that this may be nuanced with other contextual restrictions, in which case, it may be preferable to read from serving_restrictions directly. Can be used to filter the response of the creatives.list method.",
          })
          .exactOptional(),
        declaredClickThroughUrls: z
          .array(z.string())
          .meta({ description: 'The set of declared destination URLs for the creative.' })
          .exactOptional(),
        detectedAdvertiserIds: z
          .array(z.string())
          .meta({ description: 'Output only. Detected advertiser IDs, if any.' })
          .exactOptional(),
        detectedDomains: z
          .array(z.string())
          .meta({ description: 'Output only. The detected domains for this creative.' })
          .exactOptional(),
        detectedLanguages: z
          .array(z.string())
          .meta({
            description:
              'Output only. The detected languages for this creative. The order is arbitrary. The codes are 2 or 5 characters and are documented at https://developers.google.com/adwords/api/docs/appendix/languagecodes.',
          })
          .exactOptional(),
        detectedProductCategories: z
          .array(z.int32())
          .meta({
            description:
              'Output only. Detected product categories, if any. See the ad-product-categories.txt file in the technical documentation for a list of IDs.',
          })
          .exactOptional(),
        detectedSensitiveCategories: z
          .array(z.int32())
          .meta({
            description:
              'Output only. Detected sensitive categories, if any. See the ad-sensitive-categories.txt file in the technical documentation for a list of IDs. You should use these IDs along with the excluded-sensitive-category field in the bid request to filter your bids.',
          })
          .exactOptional(),
        html: HtmlContentSchema.meta({ description: 'An HTML creative.' }).exactOptional(),
        impressionTrackingUrls: z
          .array(z.string())
          .meta({ description: 'The set of URLs to be called to record an impression.' })
          .exactOptional(),
        native: NativeContentSchema.meta({ description: 'A native creative.' }).exactOptional(),
        openAuctionStatus: z
          .enum([
            'STATUS_UNSPECIFIED',
            'NOT_CHECKED',
            'CONDITIONALLY_APPROVED',
            'APPROVED',
            'DISAPPROVED',
            'PENDING_REVIEW',
            'STATUS_TYPE_UNSPECIFIED',
          ])
          .meta({
            description:
              "Output only. The top-level open auction status of this creative. If disapproved, an entry for 'auctionType = OPEN_AUCTION' (or 'ALL') in serving_restrictions will also exist. Note that this may be nuanced with other contextual restrictions, in which case, it may be preferable to read from serving_restrictions directly. Can be used to filter the response of the creatives.list method.",
          })
          .exactOptional(),
        restrictedCategories: z
          .array(z.enum(['NO_RESTRICTED_CATEGORIES', 'ALCOHOL']))
          .meta({
            description:
              'All restricted categories for the ads that may be shown from this creative.',
          })
          .exactOptional(),
        servingRestrictions: z
          .array(ServingRestrictionSchema)
          .meta({
            description:
              'Output only. The granular status of this ad in specific contexts. A context here relates to where something ultimately serves (for example, a physical location, a platform, an HTTPS versus HTTP request, or the type of auction).',
          })
          .exactOptional(),
        vendorIds: z
          .array(z.int32())
          .meta({
            description:
              'All vendor IDs for the ads that may be shown from this creative. See https://storage.googleapis.com/adx-rtb-dictionaries/vendors.txt for possible values.',
          })
          .exactOptional(),
        version: z
          .int32()
          .meta({ description: 'Output only. The version of this creative.' })
          .exactOptional(),
        video: VideoContentSchema.meta({ description: 'A video creative.' }).exactOptional(),
      }),
    )
    .output(CreativeSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2beta1AccountsAccountIdCreativesCreativeIdDealAssociations: t.procedure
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
        accountId: z.string(),
        creativeId: z.string(),
        pageSize: z.int().exactOptional(),
        pageToken: z.string().exactOptional(),
        query: z.string().exactOptional(),
      }),
    )
    .output(ListDealAssociationsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2beta1AccountsAccountIdCreativesCreativeIdDealAssociationsAdd: t.procedure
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
        accountId: z.string(),
        creativeId: z.string(),
        association: CreativeDealAssociationSchema.meta({
          description: 'The association between a creative and a deal that should be added.',
        }).exactOptional(),
      }),
    )
    .output(EmptySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2beta1AccountsAccountIdCreativesCreativeIdDealAssociationsRemove: t.procedure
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
        accountId: z.string(),
        creativeId: z.string(),
        association: CreativeDealAssociationSchema.meta({
          description: 'The association between a creative and a deal that should be removed.',
        }).exactOptional(),
      }),
    )
    .output(EmptySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2beta1AccountsAccountIdCreativesCreativeIdStopWatching: t.procedure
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
        accountId: z.string(),
        creativeId: z.string(),
      }),
    )
    .output(EmptySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2beta1AccountsAccountIdCreativesCreativeIdWatch: t.procedure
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
        accountId: z.string(),
        creativeId: z.string(),
        topic: z
          .string()
          .meta({
            description:
              'The Pub/Sub topic to publish notifications to. This topic must already exist and must give permission to ad-exchange-buyside-reports@google.com to write to the topic. This should be the full resource name in "projects/{project_id}/topics/{topic_id}" format.',
          })
          .exactOptional(),
      }),
    )
    .output(EmptySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2beta1AccountsAccountIdFinalizedProposals: t.procedure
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
        accountId: z.string(),
        filter: z.string().exactOptional(),
        filterSyntax: z.enum(['FILTER_SYNTAX_UNSPECIFIED', 'PQL', 'LIST_FILTER']).exactOptional(),
        pageSize: z.int().exactOptional(),
        pageToken: z.string().exactOptional(),
      }),
    )
    .output(ListProposalsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2beta1AccountsAccountIdFinalizedProposalsProposalIdPause: t.procedure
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
        accountId: z.string(),
        proposalId: z.string(),
        externalDealIds: z
          .array(z.string())
          .meta({
            description:
              "The external_deal_id's of the deals to be paused. If empty, all the deals in the proposal will be paused.",
          })
          .exactOptional(),
        reason: z
          .string()
          .meta({
            description:
              "The reason why the deals are being paused. This human readable message will be displayed in the seller's UI. (Max length: 1000 unicode code units.)",
          })
          .exactOptional(),
      }),
    )
    .output(ProposalSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2beta1AccountsAccountIdFinalizedProposalsProposalIdResume: t.procedure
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
        accountId: z.string(),
        proposalId: z.string(),
        externalDealIds: z
          .array(z.string())
          .meta({
            description:
              "The external_deal_id's of the deals to resume. If empty, all the deals in the proposal will be resumed.",
          })
          .exactOptional(),
      }),
    )
    .output(ProposalSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2beta1AccountsAccountIdProducts: t.procedure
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
        accountId: z.string(),
        filter: z.string().exactOptional(),
        pageSize: z.int().exactOptional(),
        pageToken: z.string().exactOptional(),
      }),
    )
    .output(ListProductsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2beta1AccountsAccountIdProductsProductId: t.procedure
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
        accountId: z.string(),
        productId: z.string(),
      }),
    )
    .output(ProductSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2beta1AccountsAccountIdProposals: t.procedure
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
        accountId: z.string(),
        filter: z.string().exactOptional(),
        filterSyntax: z.enum(['FILTER_SYNTAX_UNSPECIFIED', 'PQL', 'LIST_FILTER']).exactOptional(),
        pageSize: z.int().exactOptional(),
        pageToken: z.string().exactOptional(),
      }),
    )
    .output(ListProposalsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2beta1AccountsAccountIdProposals: t.procedure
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
        accountId: z.string(),
        billedBuyer: BuyerSchema.meta({
          description:
            'Output only. Reference to the buyer that will get billed for this proposal.',
          readOnly: true,
        }).exactOptional(),
        buyer: BuyerSchema.meta({
          description:
            'Reference to the buyer on the proposal. Note: This field may be set only when creating the resource. Modifying this field while updating the resource will result in an error.',
        }).exactOptional(),
        buyerContacts: z
          .array(ContactInformationSchema)
          .meta({ description: 'Contact information for the buyer.' })
          .exactOptional(),
        buyerPrivateData: PrivateDataSchema.meta({
          description: 'Private data for buyer. (hidden from seller).',
        }).exactOptional(),
        deals: z
          .array(DealSchema)
          .meta({
            description:
              'The deals associated with this proposal. For Private Auction proposals (whose deals have NonGuaranteedAuctionTerms), there will only be one deal.',
          })
          .exactOptional(),
        displayName: z.string().meta({ description: 'The name for the proposal.' }).exactOptional(),
        isRenegotiating: z
          .boolean()
          .meta({
            description: 'Output only. True if the proposal is being renegotiated.',
            readOnly: true,
          })
          .exactOptional(),
        isSetupComplete: z
          .boolean()
          .meta({
            description:
              'Output only. True, if the buyside inventory setup is complete for this proposal.',
            readOnly: true,
          })
          .exactOptional(),
        lastUpdaterOrCommentorRole: z
          .enum(['BUYER_SELLER_ROLE_UNSPECIFIED', 'BUYER', 'SELLER'])
          .meta({
            description:
              'Output only. The role of the last user that either updated the proposal or left a comment.',
            readOnly: true,
          })
          .exactOptional(),
        notes: z
          .array(NoteSchema)
          .meta({
            description: 'Output only. The notes associated with this proposal.',
            readOnly: true,
          })
          .exactOptional(),
        originatorRole: z
          .enum(['BUYER_SELLER_ROLE_UNSPECIFIED', 'BUYER', 'SELLER'])
          .meta({
            description: 'Output only. Indicates whether the buyer/seller created the proposal.',
            readOnly: true,
          })
          .exactOptional(),
        privateAuctionId: z
          .string()
          .meta({
            description:
              'Output only. Private auction ID if this proposal is a private auction proposal.',
            readOnly: true,
          })
          .exactOptional(),
        proposalId: z
          .string()
          .meta({ description: 'Output only. The unique ID of the proposal.', readOnly: true })
          .exactOptional(),
        proposalRevision: z
          .string()
          .meta({
            description:
              'Output only. The revision number for the proposal. Each update to the proposal or the deal causes the proposal revision number to auto-increment. The buyer keeps track of the last revision number they know of and pass it in when making an update. If the head revision number on the server has since incremented, then an ABORTED error is returned during the update operation to let the buyer know that a subsequent update was made.',
            readOnly: true,
          })
          .exactOptional(),
        proposalState: z
          .enum([
            'PROPOSAL_STATE_UNSPECIFIED',
            'PROPOSED',
            'BUYER_ACCEPTED',
            'SELLER_ACCEPTED',
            'CANCELED',
            'FINALIZED',
          ])
          .meta({ description: 'Output only. The current state of the proposal.', readOnly: true })
          .exactOptional(),
        seller: SellerSchema.meta({
          description:
            'Reference to the seller on the proposal. Note: This field may be set only when creating the resource. Modifying this field while updating the resource will result in an error.',
        }).exactOptional(),
        sellerContacts: z
          .array(ContactInformationSchema)
          .meta({ description: 'Output only. Contact information for the seller.', readOnly: true })
          .exactOptional(),
        termsAndConditions: z
          .string()
          .meta({
            description:
              'Output only. The terms and conditions set by the publisher for this proposal.',
            readOnly: true,
          })
          .exactOptional(),
        updateTime: z
          .string()
          .meta({
            description: 'Output only. The time when the proposal was last revised.',
            readOnly: true,
          })
          .exactOptional(),
      }),
    )
    .output(ProposalSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2beta1AccountsAccountIdProposalsProposalId: t.procedure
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
        accountId: z.string(),
        proposalId: z.string(),
      }),
    )
    .output(ProposalSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV2beta1AccountsAccountIdProposalsProposalId: t.procedure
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
        accountId: z.string(),
        proposalId: z.string(),
        billedBuyer: BuyerSchema.meta({
          description:
            'Output only. Reference to the buyer that will get billed for this proposal.',
          readOnly: true,
        }).exactOptional(),
        buyer: BuyerSchema.meta({
          description:
            'Reference to the buyer on the proposal. Note: This field may be set only when creating the resource. Modifying this field while updating the resource will result in an error.',
        }).exactOptional(),
        buyerContacts: z
          .array(ContactInformationSchema)
          .meta({ description: 'Contact information for the buyer.' })
          .exactOptional(),
        buyerPrivateData: PrivateDataSchema.meta({
          description: 'Private data for buyer. (hidden from seller).',
        }).exactOptional(),
        deals: z
          .array(DealSchema)
          .meta({
            description:
              'The deals associated with this proposal. For Private Auction proposals (whose deals have NonGuaranteedAuctionTerms), there will only be one deal.',
          })
          .exactOptional(),
        displayName: z.string().meta({ description: 'The name for the proposal.' }).exactOptional(),
        isRenegotiating: z
          .boolean()
          .meta({
            description: 'Output only. True if the proposal is being renegotiated.',
            readOnly: true,
          })
          .exactOptional(),
        isSetupComplete: z
          .boolean()
          .meta({
            description:
              'Output only. True, if the buyside inventory setup is complete for this proposal.',
            readOnly: true,
          })
          .exactOptional(),
        lastUpdaterOrCommentorRole: z
          .enum(['BUYER_SELLER_ROLE_UNSPECIFIED', 'BUYER', 'SELLER'])
          .meta({
            description:
              'Output only. The role of the last user that either updated the proposal or left a comment.',
            readOnly: true,
          })
          .exactOptional(),
        notes: z
          .array(NoteSchema)
          .meta({
            description: 'Output only. The notes associated with this proposal.',
            readOnly: true,
          })
          .exactOptional(),
        originatorRole: z
          .enum(['BUYER_SELLER_ROLE_UNSPECIFIED', 'BUYER', 'SELLER'])
          .meta({
            description: 'Output only. Indicates whether the buyer/seller created the proposal.',
            readOnly: true,
          })
          .exactOptional(),
        privateAuctionId: z
          .string()
          .meta({
            description:
              'Output only. Private auction ID if this proposal is a private auction proposal.',
            readOnly: true,
          })
          .exactOptional(),
        proposalRevision: z
          .string()
          .meta({
            description:
              'Output only. The revision number for the proposal. Each update to the proposal or the deal causes the proposal revision number to auto-increment. The buyer keeps track of the last revision number they know of and pass it in when making an update. If the head revision number on the server has since incremented, then an ABORTED error is returned during the update operation to let the buyer know that a subsequent update was made.',
            readOnly: true,
          })
          .exactOptional(),
        proposalState: z
          .enum([
            'PROPOSAL_STATE_UNSPECIFIED',
            'PROPOSED',
            'BUYER_ACCEPTED',
            'SELLER_ACCEPTED',
            'CANCELED',
            'FINALIZED',
          ])
          .meta({ description: 'Output only. The current state of the proposal.', readOnly: true })
          .exactOptional(),
        seller: SellerSchema.meta({
          description:
            'Reference to the seller on the proposal. Note: This field may be set only when creating the resource. Modifying this field while updating the resource will result in an error.',
        }).exactOptional(),
        sellerContacts: z
          .array(ContactInformationSchema)
          .meta({ description: 'Output only. Contact information for the seller.', readOnly: true })
          .exactOptional(),
        termsAndConditions: z
          .string()
          .meta({
            description:
              'Output only. The terms and conditions set by the publisher for this proposal.',
            readOnly: true,
          })
          .exactOptional(),
        updateTime: z
          .string()
          .meta({
            description: 'Output only. The time when the proposal was last revised.',
            readOnly: true,
          })
          .exactOptional(),
      }),
    )
    .output(ProposalSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2beta1AccountsAccountIdProposalsProposalIdAccept: t.procedure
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
        accountId: z.string(),
        proposalId: z.string(),
        proposalRevision: z
          .string()
          .meta({ description: 'The last known client revision number of the proposal.' })
          .exactOptional(),
      }),
    )
    .output(ProposalSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2beta1AccountsAccountIdProposalsProposalIdAddNote: t.procedure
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
        accountId: z.string(),
        proposalId: z.string(),
        note: NoteSchema.meta({ description: 'Details of the note to add.' }).exactOptional(),
      }),
    )
    .output(NoteSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2beta1AccountsAccountIdProposalsProposalIdCancelNegotiation: t.procedure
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
        accountId: z.string(),
        proposalId: z.string(),
      }),
    )
    .output(ProposalSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2beta1AccountsAccountIdProposalsProposalIdCompleteSetup: t.procedure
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
        accountId: z.string(),
        proposalId: z.string(),
      }),
    )
    .output(ProposalSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2beta1AccountsAccountIdProposalsProposalIdPause: t.procedure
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
        accountId: z.string(),
        proposalId: z.string(),
        reason: z
          .string()
          .meta({
            description:
              "The reason why the proposal is being paused. This human readable message will be displayed in the seller's UI. (Max length: 1000 unicode code units.)",
          })
          .exactOptional(),
      }),
    )
    .output(ProposalSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2beta1AccountsAccountIdProposalsProposalIdResume: t.procedure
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
        accountId: z.string(),
        proposalId: z.string(),
      }),
    )
    .output(ProposalSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2beta1AccountsAccountIdPublisherProfiles: t.procedure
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
        accountId: z.string(),
        pageSize: z.int().exactOptional(),
        pageToken: z.string().exactOptional(),
      }),
    )
    .output(ListPublisherProfilesResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2beta1AccountsAccountIdPublisherProfilesPublisherProfileId: t.procedure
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
        accountId: z.string(),
        publisherProfileId: z.string(),
      }),
    )
    .output(PublisherProfileSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2beta1FilterSetNameBidMetrics: t.procedure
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
        filterSetName: z.string(),
        pageSize: z.int().exactOptional(),
        pageToken: z.string().exactOptional(),
      }),
    )
    .output(ListBidMetricsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2beta1FilterSetNameBidResponseErrors: t.procedure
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
        filterSetName: z.string(),
        pageSize: z.int().exactOptional(),
        pageToken: z.string().exactOptional(),
      }),
    )
    .output(ListBidResponseErrorsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2beta1FilterSetNameBidResponsesWithoutBids: t.procedure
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
        filterSetName: z.string(),
        pageSize: z.int().exactOptional(),
        pageToken: z.string().exactOptional(),
      }),
    )
    .output(ListBidResponsesWithoutBidsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2beta1FilterSetNameFilteredBidRequests: t.procedure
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
        filterSetName: z.string(),
        pageSize: z.int().exactOptional(),
        pageToken: z.string().exactOptional(),
      }),
    )
    .output(ListFilteredBidRequestsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2beta1FilterSetNameFilteredBids: t.procedure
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
        filterSetName: z.string(),
        pageSize: z.int().exactOptional(),
        pageToken: z.string().exactOptional(),
      }),
    )
    .output(ListFilteredBidsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2beta1FilterSetNameFilteredBidsCreativeStatusIdCreatives: t.procedure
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
        filterSetName: z.string(),
        creativeStatusId: z.int(),
        pageSize: z.int().exactOptional(),
        pageToken: z.string().exactOptional(),
      }),
    )
    .output(ListCreativeStatusBreakdownByCreativeResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2beta1FilterSetNameFilteredBidsCreativeStatusIdDetails: t.procedure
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
        filterSetName: z.string(),
        creativeStatusId: z.int(),
        pageSize: z.int().exactOptional(),
        pageToken: z.string().exactOptional(),
      }),
    )
    .output(ListCreativeStatusBreakdownByDetailResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2beta1FilterSetNameImpressionMetrics: t.procedure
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
        filterSetName: z.string(),
        pageSize: z.int().exactOptional(),
        pageToken: z.string().exactOptional(),
      }),
    )
    .output(ListImpressionMetricsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2beta1FilterSetNameLosingBids: t.procedure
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
        filterSetName: z.string(),
        pageSize: z.int().exactOptional(),
        pageToken: z.string().exactOptional(),
      }),
    )
    .output(ListLosingBidsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2beta1FilterSetNameNonBillableWinningBids: t.procedure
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
        filterSetName: z.string(),
        pageSize: z.int().exactOptional(),
        pageToken: z.string().exactOptional(),
      }),
    )
    .output(ListNonBillableWinningBidsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2beta1Name: t.procedure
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
    .output(FilterSetSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV2beta1Name: t.procedure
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
  getV2beta1OwnerNameFilterSets: t.procedure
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
        ownerName: z.string(),
        pageSize: z.int().exactOptional(),
        pageToken: z.string().exactOptional(),
      }),
    )
    .output(ListFilterSetsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2beta1OwnerNameFilterSets: t.procedure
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
        ownerName: z.string(),
        isTransient: z.boolean().exactOptional(),
        absoluteDateRange: AbsoluteDateRangeSchema.meta({
          description:
            'An absolute date range, defined by a start date and an end date. Interpreted relative to Pacific time zone.',
        }).exactOptional(),
        breakdownDimensions: z
          .array(z.enum(['BREAKDOWN_DIMENSION_UNSPECIFIED', 'PUBLISHER_IDENTIFIER']))
          .meta({
            description:
              'The set of dimensions along which to break down the response; may be empty. If multiple dimensions are requested, the breakdown is along the Cartesian product of the requested dimensions.',
          })
          .exactOptional(),
        creativeId: z
          .string()
          .meta({
            description:
              'The ID of the creative on which to filter; optional. This field may be set only for a filter set that accesses account-level troubleshooting data, for example, one whose name matches the `bidders/*/accounts/*/filterSets/*` pattern.',
          })
          .exactOptional(),
        dealId: z
          .string()
          .meta({
            description:
              'The ID of the deal on which to filter; optional. This field may be set only for a filter set that accesses account-level troubleshooting data, for example, one whose name matches the `bidders/*/accounts/*/filterSets/*` pattern.',
          })
          .exactOptional(),
        environment: z
          .enum(['ENVIRONMENT_UNSPECIFIED', 'WEB', 'APP'])
          .meta({ description: 'The environment on which to filter; optional.' })
          .exactOptional(),
        format: z
          .enum([
            'FORMAT_UNSPECIFIED',
            'NATIVE_DISPLAY',
            'NATIVE_VIDEO',
            'NON_NATIVE_DISPLAY',
            'NON_NATIVE_VIDEO',
          ])
          .meta({ description: 'Creative format bidded on or allowed to bid on, can be empty.' })
          .exactOptional(),
        formats: z
          .array(
            z.enum([
              'FORMAT_UNSPECIFIED',
              'NATIVE_DISPLAY',
              'NATIVE_VIDEO',
              'NON_NATIVE_DISPLAY',
              'NON_NATIVE_VIDEO',
            ]),
          )
          .meta({
            description:
              'Creative formats bidded on or allowed to bid on, can be empty. Although this field is a list, it can only be populated with a single item. A HTTP 400 bad request error will be returned in the response if you specify multiple items.',
          })
          .exactOptional(),
        name: z
          .string()
          .meta({
            description:
              'A user-defined name of the filter set. Filter set names must be unique globally and match one of the patterns: - `bidders/*/filterSets/*` (for accessing bidder-level troubleshooting data) - `bidders/*/accounts/*/filterSets/*` (for accessing account-level troubleshooting data) This field is required in create operations.',
          })
          .exactOptional(),
        platforms: z
          .array(z.enum(['PLATFORM_UNSPECIFIED', 'DESKTOP', 'TABLET', 'MOBILE']))
          .meta({
            description:
              'The list of platforms on which to filter; may be empty. The filters represented by multiple platforms are ORed together (for example, if non-empty, results must match any one of the platforms).',
          })
          .exactOptional(),
        publisherIdentifiers: z
          .array(z.string())
          .meta({
            description:
              'For Open Bidding partners only. The list of publisher identifiers on which to filter; may be empty. The filters represented by multiple publisher identifiers are ORed together.',
          })
          .exactOptional(),
        realtimeTimeRange: RealtimeTimeRangeSchema.meta({
          description:
            'An open-ended realtime time range, defined by the aggregation start timestamp.',
        }).exactOptional(),
        relativeDateRange: RelativeDateRangeSchema.meta({
          description:
            'A relative date range, defined by an offset from today and a duration. Interpreted relative to Pacific time zone.',
        }).exactOptional(),
        sellerNetworkIds: z
          .array(z.int32())
          .meta({
            description:
              'For Authorized Buyers only. The list of IDs of the seller (publisher) networks on which to filter; may be empty. The filters represented by multiple seller network IDs are ORed together (for example, if non-empty, results must match any one of the publisher networks). See [seller-network-ids](https://developers.google.com/authorized-buyers/rtb/downloads/seller-network-ids) file for the set of existing seller network IDs.',
          })
          .exactOptional(),
        timeSeriesGranularity: z
          .enum(['TIME_SERIES_GRANULARITY_UNSPECIFIED', 'HOURLY', 'DAILY'])
          .meta({
            description:
              'The granularity of time intervals if a time series breakdown is preferred; optional.',
          })
          .exactOptional(),
      }),
    )
    .output(FilterSetSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
