import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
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
        accountId: v.string(),
        pageSize: v.optional(v.pipe(v.number(), v.integer())),
        pageToken: v.optional(v.string()),
        partnerClientId: v.optional(v.string()),
      }),
    )
    .output(ListClientsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2beta1AccountsAccountIdClients: t.procedure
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
        accountId: v.string(),
        clientAccountId: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The globally-unique numerical ID of the client. The value of this field is ignored in create and update operations.',
            ),
          ),
        ),
        clientName: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Name used to represent this client to publishers. You may have multiple clients that map to the same entity, but for each client the combination of `clientName` and entity must be unique. You can specify this field as empty. Maximum length of 255 characters is allowed.',
            ),
          ),
        ),
        entityId: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Numerical identifier of the client entity. The entity can be an advertiser, a brand, or an agency. This identifier is unique among all the entities with the same type. The value of this field is ignored if the entity type is not provided. A list of all known advertisers with their identifiers is available in the [advertisers.txt](https://storage.googleapis.com/adx-rtb-dictionaries/advertisers.txt) file. A list of all known brands with their identifiers is available in the [brands.txt](https://storage.googleapis.com/adx-rtb-dictionaries/brands.txt) file. A list of all known agencies with their identifiers is available in the [agencies.txt](https://storage.googleapis.com/adx-rtb-dictionaries/agencies.txt) file.',
            ),
          ),
        ),
        entityName: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The name of the entity. This field is automatically fetched based on the type and ID. The value of this field is ignored in create and update operations.',
            ),
          ),
        ),
        entityType: v.optional(
          v.pipe(
            v.picklist([
              'ENTITY_TYPE_UNSPECIFIED',
              'ADVERTISER',
              'BRAND',
              'AGENCY',
              'ENTITY_TYPE_UNCLASSIFIED',
            ]),
            v.description(
              'An optional field for specifying the type of the client entity: `ADVERTISER`, `BRAND`, or `AGENCY`.',
            ),
          ),
        ),
        partnerClientId: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Optional arbitrary unique identifier of this client buyer from the standpoint of its Ad Exchange sponsor buyer. This field can be used to associate a client buyer with the identifier in the namespace of its sponsor buyer, lookup client buyers by that identifier and verify whether an Ad Exchange counterpart of a given client buyer already exists. If present, must be unique among all the client buyers for its Ad Exchange sponsor buyer.',
            ),
          ),
        ),
        role: v.optional(
          v.pipe(
            v.picklist([
              'CLIENT_ROLE_UNSPECIFIED',
              'CLIENT_DEAL_VIEWER',
              'CLIENT_DEAL_NEGOTIATOR',
              'CLIENT_DEAL_APPROVER',
            ]),
            v.description(
              'The role which is assigned to the client buyer. Each role implies a set of permissions granted to the client. Must be one of `CLIENT_DEAL_VIEWER`, `CLIENT_DEAL_NEGOTIATOR` or `CLIENT_DEAL_APPROVER`.',
            ),
          ),
        ),
        status: v.optional(
          v.pipe(
            v.picklist(['CLIENT_STATUS_UNSPECIFIED', 'DISABLED', 'ACTIVE']),
            v.description('The status of the client buyer.'),
          ),
        ),
        visibleToSeller: v.optional(
          v.pipe(
            v.boolean(),
            v.description('Whether the client buyer will be visible to sellers.'),
          ),
        ),
      }),
    )
    .output(ClientSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2beta1AccountsAccountIdClientsClientAccountId: t.procedure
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
        accountId: v.string(),
        clientAccountId: v.string(),
      }),
    )
    .output(ClientSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV2beta1AccountsAccountIdClientsClientAccountId: t.procedure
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
        accountId: v.string(),
        clientAccountId: v.string(),
        clientName: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Name used to represent this client to publishers. You may have multiple clients that map to the same entity, but for each client the combination of `clientName` and entity must be unique. You can specify this field as empty. Maximum length of 255 characters is allowed.',
            ),
          ),
        ),
        entityId: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Numerical identifier of the client entity. The entity can be an advertiser, a brand, or an agency. This identifier is unique among all the entities with the same type. The value of this field is ignored if the entity type is not provided. A list of all known advertisers with their identifiers is available in the [advertisers.txt](https://storage.googleapis.com/adx-rtb-dictionaries/advertisers.txt) file. A list of all known brands with their identifiers is available in the [brands.txt](https://storage.googleapis.com/adx-rtb-dictionaries/brands.txt) file. A list of all known agencies with their identifiers is available in the [agencies.txt](https://storage.googleapis.com/adx-rtb-dictionaries/agencies.txt) file.',
            ),
          ),
        ),
        entityName: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The name of the entity. This field is automatically fetched based on the type and ID. The value of this field is ignored in create and update operations.',
            ),
          ),
        ),
        entityType: v.optional(
          v.pipe(
            v.picklist([
              'ENTITY_TYPE_UNSPECIFIED',
              'ADVERTISER',
              'BRAND',
              'AGENCY',
              'ENTITY_TYPE_UNCLASSIFIED',
            ]),
            v.description(
              'An optional field for specifying the type of the client entity: `ADVERTISER`, `BRAND`, or `AGENCY`.',
            ),
          ),
        ),
        partnerClientId: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Optional arbitrary unique identifier of this client buyer from the standpoint of its Ad Exchange sponsor buyer. This field can be used to associate a client buyer with the identifier in the namespace of its sponsor buyer, lookup client buyers by that identifier and verify whether an Ad Exchange counterpart of a given client buyer already exists. If present, must be unique among all the client buyers for its Ad Exchange sponsor buyer.',
            ),
          ),
        ),
        role: v.optional(
          v.pipe(
            v.picklist([
              'CLIENT_ROLE_UNSPECIFIED',
              'CLIENT_DEAL_VIEWER',
              'CLIENT_DEAL_NEGOTIATOR',
              'CLIENT_DEAL_APPROVER',
            ]),
            v.description(
              'The role which is assigned to the client buyer. Each role implies a set of permissions granted to the client. Must be one of `CLIENT_DEAL_VIEWER`, `CLIENT_DEAL_NEGOTIATOR` or `CLIENT_DEAL_APPROVER`.',
            ),
          ),
        ),
        status: v.optional(
          v.pipe(
            v.picklist(['CLIENT_STATUS_UNSPECIFIED', 'DISABLED', 'ACTIVE']),
            v.description('The status of the client buyer.'),
          ),
        ),
        visibleToSeller: v.optional(
          v.pipe(
            v.boolean(),
            v.description('Whether the client buyer will be visible to sellers.'),
          ),
        ),
      }),
    )
    .output(ClientSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2beta1AccountsAccountIdClientsClientAccountIdInvitations: t.procedure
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
        accountId: v.string(),
        clientAccountId: v.string(),
        pageSize: v.optional(v.pipe(v.number(), v.integer())),
        pageToken: v.optional(v.string()),
      }),
    )
    .output(ListClientUserInvitationsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2beta1AccountsAccountIdClientsClientAccountIdInvitations: t.procedure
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
        accountId: v.string(),
        clientAccountId: v.string(),
        email: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The email address to which the invitation is sent. Email addresses should be unique among all client users under each sponsor buyer.',
            ),
          ),
        ),
        invitationId: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The unique numerical ID of the invitation that is sent to the user. The value of this field is ignored in create operations.',
            ),
          ),
        ),
      }),
    )
    .output(ClientUserInvitationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2beta1AccountsAccountIdClientsClientAccountIdInvitationsInvitationId: t.procedure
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
        accountId: v.string(),
        clientAccountId: v.string(),
        invitationId: v.string(),
      }),
    )
    .output(ClientUserInvitationSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2beta1AccountsAccountIdClientsClientAccountIdUsers: t.procedure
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
        accountId: v.string(),
        clientAccountId: v.string(),
        pageSize: v.optional(v.pipe(v.number(), v.integer())),
        pageToken: v.optional(v.string()),
      }),
    )
    .output(ListClientUsersResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2beta1AccountsAccountIdClientsClientAccountIdUsersUserId: t.procedure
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
        accountId: v.string(),
        clientAccountId: v.string(),
        userId: v.string(),
      }),
    )
    .output(ClientUserSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV2beta1AccountsAccountIdClientsClientAccountIdUsersUserId: t.procedure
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
        accountId: v.string(),
        clientAccountId: v.string(),
        userId: v.string(),
        email: v.optional(
          v.pipe(
            v.string(),
            v.description(
              "User's email address. The value of this field is ignored in an update operation.",
            ),
          ),
        ),
        status: v.optional(
          v.pipe(
            v.picklist(['USER_STATUS_UNSPECIFIED', 'PENDING', 'ACTIVE', 'DISABLED']),
            v.description('The status of the client user.'),
          ),
        ),
      }),
    )
    .output(ClientUserSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2beta1AccountsAccountIdCreatives: t.procedure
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
        accountId: v.string(),
        pageSize: v.optional(v.pipe(v.number(), v.integer())),
        pageToken: v.optional(v.string()),
        query: v.optional(v.string()),
      }),
    )
    .output(ListCreativesResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2beta1AccountsAccountIdCreatives: t.procedure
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
        accountId: v.string(),
        duplicateIdMode: v.optional(v.picklist(['NO_DUPLICATES', 'FORCE_ENABLE_DUPLICATE_IDS'])),
        adChoicesDestinationUrl: v.optional(
          v.pipe(v.string(), v.description('The link to AdChoices destination page.')),
        ),
        adTechnologyProviders: v.optional(
          v.pipe(
            AdTechnologyProvidersSchema,
            v.description('Output only. The detected ad technology providers.'),
          ),
        ),
        advertiserName: v.optional(
          v.pipe(
            v.string(),
            v.description('The name of the company being advertised in the creative.'),
          ),
        ),
        agencyId: v.optional(v.pipe(v.string(), v.description('The agency ID for this creative.'))),
        apiUpdateTime: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Output only. The last update timestamp of the creative through the API.',
            ),
          ),
        ),
        attributes: v.optional(
          v.pipe(
            v.array(
              v.picklist([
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
            ),
            v.description(
              'All attributes for the ads that may be shown from this creative. Can be used to filter the response of the creatives.list method.',
            ),
          ),
        ),
        clickThroughUrls: v.optional(
          v.pipe(
            v.array(v.string()),
            v.description('The set of destination URLs for the creative.'),
          ),
        ),
        corrections: v.optional(
          v.pipe(
            v.array(CorrectionSchema),
            v.description('Output only. Shows any corrections that were applied to this creative.'),
          ),
        ),
        creativeId: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The buyer-defined creative ID of this creative. Can be used to filter the response of the creatives.list method.',
            ),
          ),
        ),
        dealsStatus: v.optional(
          v.pipe(
            v.picklist([
              'STATUS_UNSPECIFIED',
              'NOT_CHECKED',
              'CONDITIONALLY_APPROVED',
              'APPROVED',
              'DISAPPROVED',
              'PENDING_REVIEW',
              'STATUS_TYPE_UNSPECIFIED',
            ]),
            v.description(
              "Output only. The top-level deals status of this creative. If disapproved, an entry for 'auctionType=DIRECT_DEALS' (or 'ALL') in serving_restrictions will also exist. Note that this may be nuanced with other contextual restrictions, in which case, it may be preferable to read from serving_restrictions directly. Can be used to filter the response of the creatives.list method.",
            ),
          ),
        ),
        declaredClickThroughUrls: v.optional(
          v.pipe(
            v.array(v.string()),
            v.description('The set of declared destination URLs for the creative.'),
          ),
        ),
        detectedAdvertiserIds: v.optional(
          v.pipe(
            v.array(v.string()),
            v.description('Output only. Detected advertiser IDs, if any.'),
          ),
        ),
        detectedDomains: v.optional(
          v.pipe(
            v.array(v.string()),
            v.description('Output only. The detected domains for this creative.'),
          ),
        ),
        detectedLanguages: v.optional(
          v.pipe(
            v.array(v.string()),
            v.description(
              'Output only. The detected languages for this creative. The order is arbitrary. The codes are 2 or 5 characters and are documented at https://developers.google.com/adwords/api/docs/appendix/languagecodes.',
            ),
          ),
        ),
        detectedProductCategories: v.optional(
          v.pipe(
            v.array(
              v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            ),
            v.description(
              'Output only. Detected product categories, if any. See the ad-product-categories.txt file in the technical documentation for a list of IDs.',
            ),
          ),
        ),
        detectedSensitiveCategories: v.optional(
          v.pipe(
            v.array(
              v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            ),
            v.description(
              'Output only. Detected sensitive categories, if any. See the ad-sensitive-categories.txt file in the technical documentation for a list of IDs. You should use these IDs along with the excluded-sensitive-category field in the bid request to filter your bids.',
            ),
          ),
        ),
        html: v.optional(v.pipe(HtmlContentSchema, v.description('An HTML creative.'))),
        impressionTrackingUrls: v.optional(
          v.pipe(
            v.array(v.string()),
            v.description('The set of URLs to be called to record an impression.'),
          ),
        ),
        native: v.optional(v.pipe(NativeContentSchema, v.description('A native creative.'))),
        openAuctionStatus: v.optional(
          v.pipe(
            v.picklist([
              'STATUS_UNSPECIFIED',
              'NOT_CHECKED',
              'CONDITIONALLY_APPROVED',
              'APPROVED',
              'DISAPPROVED',
              'PENDING_REVIEW',
              'STATUS_TYPE_UNSPECIFIED',
            ]),
            v.description(
              "Output only. The top-level open auction status of this creative. If disapproved, an entry for 'auctionType = OPEN_AUCTION' (or 'ALL') in serving_restrictions will also exist. Note that this may be nuanced with other contextual restrictions, in which case, it may be preferable to read from serving_restrictions directly. Can be used to filter the response of the creatives.list method.",
            ),
          ),
        ),
        restrictedCategories: v.optional(
          v.pipe(
            v.array(v.picklist(['NO_RESTRICTED_CATEGORIES', 'ALCOHOL'])),
            v.description(
              'All restricted categories for the ads that may be shown from this creative.',
            ),
          ),
        ),
        servingRestrictions: v.optional(
          v.pipe(
            v.array(ServingRestrictionSchema),
            v.description(
              'Output only. The granular status of this ad in specific contexts. A context here relates to where something ultimately serves (for example, a physical location, a platform, an HTTPS versus HTTP request, or the type of auction).',
            ),
          ),
        ),
        vendorIds: v.optional(
          v.pipe(
            v.array(
              v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            ),
            v.description(
              'All vendor IDs for the ads that may be shown from this creative. See https://storage.googleapis.com/adx-rtb-dictionaries/vendors.txt for possible values.',
            ),
          ),
        ),
        version: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            v.description('Output only. The version of this creative.'),
          ),
        ),
        video: v.optional(v.pipe(VideoContentSchema, v.description('A video creative.'))),
      }),
    )
    .output(CreativeSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2beta1AccountsAccountIdCreativesCreativeId: t.procedure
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
        accountId: v.string(),
        creativeId: v.string(),
      }),
    )
    .output(CreativeSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV2beta1AccountsAccountIdCreativesCreativeId: t.procedure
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
        accountId: v.string(),
        creativeId: v.string(),
        adChoicesDestinationUrl: v.optional(
          v.pipe(v.string(), v.description('The link to AdChoices destination page.')),
        ),
        adTechnologyProviders: v.optional(
          v.pipe(
            AdTechnologyProvidersSchema,
            v.description('Output only. The detected ad technology providers.'),
          ),
        ),
        advertiserName: v.optional(
          v.pipe(
            v.string(),
            v.description('The name of the company being advertised in the creative.'),
          ),
        ),
        agencyId: v.optional(v.pipe(v.string(), v.description('The agency ID for this creative.'))),
        apiUpdateTime: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Output only. The last update timestamp of the creative through the API.',
            ),
          ),
        ),
        attributes: v.optional(
          v.pipe(
            v.array(
              v.picklist([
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
            ),
            v.description(
              'All attributes for the ads that may be shown from this creative. Can be used to filter the response of the creatives.list method.',
            ),
          ),
        ),
        clickThroughUrls: v.optional(
          v.pipe(
            v.array(v.string()),
            v.description('The set of destination URLs for the creative.'),
          ),
        ),
        corrections: v.optional(
          v.pipe(
            v.array(CorrectionSchema),
            v.description('Output only. Shows any corrections that were applied to this creative.'),
          ),
        ),
        dealsStatus: v.optional(
          v.pipe(
            v.picklist([
              'STATUS_UNSPECIFIED',
              'NOT_CHECKED',
              'CONDITIONALLY_APPROVED',
              'APPROVED',
              'DISAPPROVED',
              'PENDING_REVIEW',
              'STATUS_TYPE_UNSPECIFIED',
            ]),
            v.description(
              "Output only. The top-level deals status of this creative. If disapproved, an entry for 'auctionType=DIRECT_DEALS' (or 'ALL') in serving_restrictions will also exist. Note that this may be nuanced with other contextual restrictions, in which case, it may be preferable to read from serving_restrictions directly. Can be used to filter the response of the creatives.list method.",
            ),
          ),
        ),
        declaredClickThroughUrls: v.optional(
          v.pipe(
            v.array(v.string()),
            v.description('The set of declared destination URLs for the creative.'),
          ),
        ),
        detectedAdvertiserIds: v.optional(
          v.pipe(
            v.array(v.string()),
            v.description('Output only. Detected advertiser IDs, if any.'),
          ),
        ),
        detectedDomains: v.optional(
          v.pipe(
            v.array(v.string()),
            v.description('Output only. The detected domains for this creative.'),
          ),
        ),
        detectedLanguages: v.optional(
          v.pipe(
            v.array(v.string()),
            v.description(
              'Output only. The detected languages for this creative. The order is arbitrary. The codes are 2 or 5 characters and are documented at https://developers.google.com/adwords/api/docs/appendix/languagecodes.',
            ),
          ),
        ),
        detectedProductCategories: v.optional(
          v.pipe(
            v.array(
              v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            ),
            v.description(
              'Output only. Detected product categories, if any. See the ad-product-categories.txt file in the technical documentation for a list of IDs.',
            ),
          ),
        ),
        detectedSensitiveCategories: v.optional(
          v.pipe(
            v.array(
              v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            ),
            v.description(
              'Output only. Detected sensitive categories, if any. See the ad-sensitive-categories.txt file in the technical documentation for a list of IDs. You should use these IDs along with the excluded-sensitive-category field in the bid request to filter your bids.',
            ),
          ),
        ),
        html: v.optional(v.pipe(HtmlContentSchema, v.description('An HTML creative.'))),
        impressionTrackingUrls: v.optional(
          v.pipe(
            v.array(v.string()),
            v.description('The set of URLs to be called to record an impression.'),
          ),
        ),
        native: v.optional(v.pipe(NativeContentSchema, v.description('A native creative.'))),
        openAuctionStatus: v.optional(
          v.pipe(
            v.picklist([
              'STATUS_UNSPECIFIED',
              'NOT_CHECKED',
              'CONDITIONALLY_APPROVED',
              'APPROVED',
              'DISAPPROVED',
              'PENDING_REVIEW',
              'STATUS_TYPE_UNSPECIFIED',
            ]),
            v.description(
              "Output only. The top-level open auction status of this creative. If disapproved, an entry for 'auctionType = OPEN_AUCTION' (or 'ALL') in serving_restrictions will also exist. Note that this may be nuanced with other contextual restrictions, in which case, it may be preferable to read from serving_restrictions directly. Can be used to filter the response of the creatives.list method.",
            ),
          ),
        ),
        restrictedCategories: v.optional(
          v.pipe(
            v.array(v.picklist(['NO_RESTRICTED_CATEGORIES', 'ALCOHOL'])),
            v.description(
              'All restricted categories for the ads that may be shown from this creative.',
            ),
          ),
        ),
        servingRestrictions: v.optional(
          v.pipe(
            v.array(ServingRestrictionSchema),
            v.description(
              'Output only. The granular status of this ad in specific contexts. A context here relates to where something ultimately serves (for example, a physical location, a platform, an HTTPS versus HTTP request, or the type of auction).',
            ),
          ),
        ),
        vendorIds: v.optional(
          v.pipe(
            v.array(
              v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            ),
            v.description(
              'All vendor IDs for the ads that may be shown from this creative. See https://storage.googleapis.com/adx-rtb-dictionaries/vendors.txt for possible values.',
            ),
          ),
        ),
        version: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            v.description('Output only. The version of this creative.'),
          ),
        ),
        video: v.optional(v.pipe(VideoContentSchema, v.description('A video creative.'))),
      }),
    )
    .output(CreativeSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2beta1AccountsAccountIdCreativesCreativeIdDealAssociations: t.procedure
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
        accountId: v.string(),
        creativeId: v.string(),
        pageSize: v.optional(v.pipe(v.number(), v.integer())),
        pageToken: v.optional(v.string()),
        query: v.optional(v.string()),
      }),
    )
    .output(ListDealAssociationsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2beta1AccountsAccountIdCreativesCreativeIdDealAssociationsAdd: t.procedure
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
        accountId: v.string(),
        creativeId: v.string(),
        association: v.optional(
          v.pipe(
            CreativeDealAssociationSchema,
            v.description('The association between a creative and a deal that should be added.'),
          ),
        ),
      }),
    )
    .output(EmptySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2beta1AccountsAccountIdCreativesCreativeIdDealAssociationsRemove: t.procedure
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
        accountId: v.string(),
        creativeId: v.string(),
        association: v.optional(
          v.pipe(
            CreativeDealAssociationSchema,
            v.description('The association between a creative and a deal that should be removed.'),
          ),
        ),
      }),
    )
    .output(EmptySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2beta1AccountsAccountIdCreativesCreativeIdStopWatching: t.procedure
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
        accountId: v.string(),
        creativeId: v.string(),
      }),
    )
    .output(EmptySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2beta1AccountsAccountIdCreativesCreativeIdWatch: t.procedure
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
        accountId: v.string(),
        creativeId: v.string(),
        topic: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The Pub/Sub topic to publish notifications to. This topic must already exist and must give permission to ad-exchange-buyside-reports@google.com to write to the topic. This should be the full resource name in "projects/{project_id}/topics/{topic_id}" format.',
            ),
          ),
        ),
      }),
    )
    .output(EmptySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2beta1AccountsAccountIdFinalizedProposals: t.procedure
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
        accountId: v.string(),
        filter: v.optional(v.string()),
        filterSyntax: v.optional(v.picklist(['FILTER_SYNTAX_UNSPECIFIED', 'PQL', 'LIST_FILTER'])),
        pageSize: v.optional(v.pipe(v.number(), v.integer())),
        pageToken: v.optional(v.string()),
      }),
    )
    .output(ListProposalsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2beta1AccountsAccountIdFinalizedProposalsProposalIdPause: t.procedure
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
        accountId: v.string(),
        proposalId: v.string(),
        externalDealIds: v.optional(
          v.pipe(
            v.array(v.string()),
            v.description(
              "The external_deal_id's of the deals to be paused. If empty, all the deals in the proposal will be paused.",
            ),
          ),
        ),
        reason: v.optional(
          v.pipe(
            v.string(),
            v.description(
              "The reason why the deals are being paused. This human readable message will be displayed in the seller's UI. (Max length: 1000 unicode code units.)",
            ),
          ),
        ),
      }),
    )
    .output(ProposalSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2beta1AccountsAccountIdFinalizedProposalsProposalIdResume: t.procedure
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
        accountId: v.string(),
        proposalId: v.string(),
        externalDealIds: v.optional(
          v.pipe(
            v.array(v.string()),
            v.description(
              "The external_deal_id's of the deals to resume. If empty, all the deals in the proposal will be resumed.",
            ),
          ),
        ),
      }),
    )
    .output(ProposalSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2beta1AccountsAccountIdProducts: t.procedure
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
        accountId: v.string(),
        filter: v.optional(v.string()),
        pageSize: v.optional(v.pipe(v.number(), v.integer())),
        pageToken: v.optional(v.string()),
      }),
    )
    .output(ListProductsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2beta1AccountsAccountIdProductsProductId: t.procedure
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
        accountId: v.string(),
        productId: v.string(),
      }),
    )
    .output(ProductSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2beta1AccountsAccountIdProposals: t.procedure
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
        accountId: v.string(),
        filter: v.optional(v.string()),
        filterSyntax: v.optional(v.picklist(['FILTER_SYNTAX_UNSPECIFIED', 'PQL', 'LIST_FILTER'])),
        pageSize: v.optional(v.pipe(v.number(), v.integer())),
        pageToken: v.optional(v.string()),
      }),
    )
    .output(ListProposalsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2beta1AccountsAccountIdProposals: t.procedure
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
        accountId: v.string(),
        billedBuyer: v.optional(
          v.pipe(
            BuyerSchema,
            v.description(
              'Output only. Reference to the buyer that will get billed for this proposal.',
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        buyer: v.optional(
          v.pipe(
            BuyerSchema,
            v.description(
              'Reference to the buyer on the proposal. Note: This field may be set only when creating the resource. Modifying this field while updating the resource will result in an error.',
            ),
          ),
        ),
        buyerContacts: v.optional(
          v.pipe(
            v.array(ContactInformationSchema),
            v.description('Contact information for the buyer.'),
          ),
        ),
        buyerPrivateData: v.optional(
          v.pipe(PrivateDataSchema, v.description('Private data for buyer. (hidden from seller).')),
        ),
        deals: v.optional(
          v.pipe(
            v.array(DealSchema),
            v.description(
              'The deals associated with this proposal. For Private Auction proposals (whose deals have NonGuaranteedAuctionTerms), there will only be one deal.',
            ),
          ),
        ),
        displayName: v.optional(v.pipe(v.string(), v.description('The name for the proposal.'))),
        isRenegotiating: v.optional(
          v.pipe(
            v.boolean(),
            v.description('Output only. True if the proposal is being renegotiated.'),
            v.metadata({ readOnly: true }),
          ),
        ),
        isSetupComplete: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Output only. True, if the buyside inventory setup is complete for this proposal.',
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        lastUpdaterOrCommentorRole: v.optional(
          v.pipe(
            v.picklist(['BUYER_SELLER_ROLE_UNSPECIFIED', 'BUYER', 'SELLER']),
            v.description(
              'Output only. The role of the last user that either updated the proposal or left a comment.',
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        notes: v.optional(
          v.pipe(
            v.array(NoteSchema),
            v.description('Output only. The notes associated with this proposal.'),
            v.metadata({ readOnly: true }),
          ),
        ),
        originatorRole: v.optional(
          v.pipe(
            v.picklist(['BUYER_SELLER_ROLE_UNSPECIFIED', 'BUYER', 'SELLER']),
            v.description('Output only. Indicates whether the buyer/seller created the proposal.'),
            v.metadata({ readOnly: true }),
          ),
        ),
        privateAuctionId: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Output only. Private auction ID if this proposal is a private auction proposal.',
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        proposalId: v.optional(
          v.pipe(
            v.string(),
            v.description('Output only. The unique ID of the proposal.'),
            v.metadata({ readOnly: true }),
          ),
        ),
        proposalRevision: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Output only. The revision number for the proposal. Each update to the proposal or the deal causes the proposal revision number to auto-increment. The buyer keeps track of the last revision number they know of and pass it in when making an update. If the head revision number on the server has since incremented, then an ABORTED error is returned during the update operation to let the buyer know that a subsequent update was made.',
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        proposalState: v.optional(
          v.pipe(
            v.picklist([
              'PROPOSAL_STATE_UNSPECIFIED',
              'PROPOSED',
              'BUYER_ACCEPTED',
              'SELLER_ACCEPTED',
              'CANCELED',
              'FINALIZED',
            ]),
            v.description('Output only. The current state of the proposal.'),
            v.metadata({ readOnly: true }),
          ),
        ),
        seller: v.optional(
          v.pipe(
            SellerSchema,
            v.description(
              'Reference to the seller on the proposal. Note: This field may be set only when creating the resource. Modifying this field while updating the resource will result in an error.',
            ),
          ),
        ),
        sellerContacts: v.optional(
          v.pipe(
            v.array(ContactInformationSchema),
            v.description('Output only. Contact information for the seller.'),
            v.metadata({ readOnly: true }),
          ),
        ),
        termsAndConditions: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Output only. The terms and conditions set by the publisher for this proposal.',
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        updateTime: v.optional(
          v.pipe(
            v.string(),
            v.description('Output only. The time when the proposal was last revised.'),
            v.metadata({ readOnly: true }),
          ),
        ),
      }),
    )
    .output(ProposalSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2beta1AccountsAccountIdProposalsProposalId: t.procedure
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
        accountId: v.string(),
        proposalId: v.string(),
      }),
    )
    .output(ProposalSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV2beta1AccountsAccountIdProposalsProposalId: t.procedure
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
        accountId: v.string(),
        proposalId: v.string(),
        billedBuyer: v.optional(
          v.pipe(
            BuyerSchema,
            v.description(
              'Output only. Reference to the buyer that will get billed for this proposal.',
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        buyer: v.optional(
          v.pipe(
            BuyerSchema,
            v.description(
              'Reference to the buyer on the proposal. Note: This field may be set only when creating the resource. Modifying this field while updating the resource will result in an error.',
            ),
          ),
        ),
        buyerContacts: v.optional(
          v.pipe(
            v.array(ContactInformationSchema),
            v.description('Contact information for the buyer.'),
          ),
        ),
        buyerPrivateData: v.optional(
          v.pipe(PrivateDataSchema, v.description('Private data for buyer. (hidden from seller).')),
        ),
        deals: v.optional(
          v.pipe(
            v.array(DealSchema),
            v.description(
              'The deals associated with this proposal. For Private Auction proposals (whose deals have NonGuaranteedAuctionTerms), there will only be one deal.',
            ),
          ),
        ),
        displayName: v.optional(v.pipe(v.string(), v.description('The name for the proposal.'))),
        isRenegotiating: v.optional(
          v.pipe(
            v.boolean(),
            v.description('Output only. True if the proposal is being renegotiated.'),
            v.metadata({ readOnly: true }),
          ),
        ),
        isSetupComplete: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Output only. True, if the buyside inventory setup is complete for this proposal.',
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        lastUpdaterOrCommentorRole: v.optional(
          v.pipe(
            v.picklist(['BUYER_SELLER_ROLE_UNSPECIFIED', 'BUYER', 'SELLER']),
            v.description(
              'Output only. The role of the last user that either updated the proposal or left a comment.',
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        notes: v.optional(
          v.pipe(
            v.array(NoteSchema),
            v.description('Output only. The notes associated with this proposal.'),
            v.metadata({ readOnly: true }),
          ),
        ),
        originatorRole: v.optional(
          v.pipe(
            v.picklist(['BUYER_SELLER_ROLE_UNSPECIFIED', 'BUYER', 'SELLER']),
            v.description('Output only. Indicates whether the buyer/seller created the proposal.'),
            v.metadata({ readOnly: true }),
          ),
        ),
        privateAuctionId: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Output only. Private auction ID if this proposal is a private auction proposal.',
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        proposalRevision: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Output only. The revision number for the proposal. Each update to the proposal or the deal causes the proposal revision number to auto-increment. The buyer keeps track of the last revision number they know of and pass it in when making an update. If the head revision number on the server has since incremented, then an ABORTED error is returned during the update operation to let the buyer know that a subsequent update was made.',
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        proposalState: v.optional(
          v.pipe(
            v.picklist([
              'PROPOSAL_STATE_UNSPECIFIED',
              'PROPOSED',
              'BUYER_ACCEPTED',
              'SELLER_ACCEPTED',
              'CANCELED',
              'FINALIZED',
            ]),
            v.description('Output only. The current state of the proposal.'),
            v.metadata({ readOnly: true }),
          ),
        ),
        seller: v.optional(
          v.pipe(
            SellerSchema,
            v.description(
              'Reference to the seller on the proposal. Note: This field may be set only when creating the resource. Modifying this field while updating the resource will result in an error.',
            ),
          ),
        ),
        sellerContacts: v.optional(
          v.pipe(
            v.array(ContactInformationSchema),
            v.description('Output only. Contact information for the seller.'),
            v.metadata({ readOnly: true }),
          ),
        ),
        termsAndConditions: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Output only. The terms and conditions set by the publisher for this proposal.',
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        updateTime: v.optional(
          v.pipe(
            v.string(),
            v.description('Output only. The time when the proposal was last revised.'),
            v.metadata({ readOnly: true }),
          ),
        ),
      }),
    )
    .output(ProposalSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2beta1AccountsAccountIdProposalsProposalIdAccept: t.procedure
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
        accountId: v.string(),
        proposalId: v.string(),
        proposalRevision: v.optional(
          v.pipe(
            v.string(),
            v.description('The last known client revision number of the proposal.'),
          ),
        ),
      }),
    )
    .output(ProposalSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2beta1AccountsAccountIdProposalsProposalIdAddNote: t.procedure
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
        accountId: v.string(),
        proposalId: v.string(),
        note: v.optional(v.pipe(NoteSchema, v.description('Details of the note to add.'))),
      }),
    )
    .output(NoteSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2beta1AccountsAccountIdProposalsProposalIdCancelNegotiation: t.procedure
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
        accountId: v.string(),
        proposalId: v.string(),
      }),
    )
    .output(ProposalSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2beta1AccountsAccountIdProposalsProposalIdCompleteSetup: t.procedure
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
        accountId: v.string(),
        proposalId: v.string(),
      }),
    )
    .output(ProposalSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2beta1AccountsAccountIdProposalsProposalIdPause: t.procedure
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
        accountId: v.string(),
        proposalId: v.string(),
        reason: v.optional(
          v.pipe(
            v.string(),
            v.description(
              "The reason why the proposal is being paused. This human readable message will be displayed in the seller's UI. (Max length: 1000 unicode code units.)",
            ),
          ),
        ),
      }),
    )
    .output(ProposalSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2beta1AccountsAccountIdProposalsProposalIdResume: t.procedure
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
        accountId: v.string(),
        proposalId: v.string(),
      }),
    )
    .output(ProposalSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2beta1AccountsAccountIdPublisherProfiles: t.procedure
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
        accountId: v.string(),
        pageSize: v.optional(v.pipe(v.number(), v.integer())),
        pageToken: v.optional(v.string()),
      }),
    )
    .output(ListPublisherProfilesResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2beta1AccountsAccountIdPublisherProfilesPublisherProfileId: t.procedure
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
        accountId: v.string(),
        publisherProfileId: v.string(),
      }),
    )
    .output(PublisherProfileSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2beta1FilterSetNameBidMetrics: t.procedure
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
        filterSetName: v.string(),
        pageSize: v.optional(v.pipe(v.number(), v.integer())),
        pageToken: v.optional(v.string()),
      }),
    )
    .output(ListBidMetricsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2beta1FilterSetNameBidResponseErrors: t.procedure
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
        filterSetName: v.string(),
        pageSize: v.optional(v.pipe(v.number(), v.integer())),
        pageToken: v.optional(v.string()),
      }),
    )
    .output(ListBidResponseErrorsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2beta1FilterSetNameBidResponsesWithoutBids: t.procedure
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
        filterSetName: v.string(),
        pageSize: v.optional(v.pipe(v.number(), v.integer())),
        pageToken: v.optional(v.string()),
      }),
    )
    .output(ListBidResponsesWithoutBidsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2beta1FilterSetNameFilteredBidRequests: t.procedure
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
        filterSetName: v.string(),
        pageSize: v.optional(v.pipe(v.number(), v.integer())),
        pageToken: v.optional(v.string()),
      }),
    )
    .output(ListFilteredBidRequestsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2beta1FilterSetNameFilteredBids: t.procedure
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
        filterSetName: v.string(),
        pageSize: v.optional(v.pipe(v.number(), v.integer())),
        pageToken: v.optional(v.string()),
      }),
    )
    .output(ListFilteredBidsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2beta1FilterSetNameFilteredBidsCreativeStatusIdCreatives: t.procedure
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
        filterSetName: v.string(),
        creativeStatusId: v.pipe(v.number(), v.integer()),
        pageSize: v.optional(v.pipe(v.number(), v.integer())),
        pageToken: v.optional(v.string()),
      }),
    )
    .output(ListCreativeStatusBreakdownByCreativeResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2beta1FilterSetNameFilteredBidsCreativeStatusIdDetails: t.procedure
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
        filterSetName: v.string(),
        creativeStatusId: v.pipe(v.number(), v.integer()),
        pageSize: v.optional(v.pipe(v.number(), v.integer())),
        pageToken: v.optional(v.string()),
      }),
    )
    .output(ListCreativeStatusBreakdownByDetailResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2beta1FilterSetNameImpressionMetrics: t.procedure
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
        filterSetName: v.string(),
        pageSize: v.optional(v.pipe(v.number(), v.integer())),
        pageToken: v.optional(v.string()),
      }),
    )
    .output(ListImpressionMetricsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2beta1FilterSetNameLosingBids: t.procedure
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
        filterSetName: v.string(),
        pageSize: v.optional(v.pipe(v.number(), v.integer())),
        pageToken: v.optional(v.string()),
      }),
    )
    .output(ListLosingBidsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2beta1FilterSetNameNonBillableWinningBids: t.procedure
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
        filterSetName: v.string(),
        pageSize: v.optional(v.pipe(v.number(), v.integer())),
        pageToken: v.optional(v.string()),
      }),
    )
    .output(ListNonBillableWinningBidsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2beta1Name: t.procedure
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
    .output(FilterSetSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV2beta1Name: t.procedure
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
    .output(EmptySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2beta1OwnerNameFilterSets: t.procedure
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
        ownerName: v.string(),
        pageSize: v.optional(v.pipe(v.number(), v.integer())),
        pageToken: v.optional(v.string()),
      }),
    )
    .output(ListFilterSetsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2beta1OwnerNameFilterSets: t.procedure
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
        ownerName: v.string(),
        isTransient: v.optional(v.boolean()),
        absoluteDateRange: v.optional(
          v.pipe(
            AbsoluteDateRangeSchema,
            v.description(
              'An absolute date range, defined by a start date and an end date. Interpreted relative to Pacific time zone.',
            ),
          ),
        ),
        breakdownDimensions: v.optional(
          v.pipe(
            v.array(v.picklist(['BREAKDOWN_DIMENSION_UNSPECIFIED', 'PUBLISHER_IDENTIFIER'])),
            v.description(
              'The set of dimensions along which to break down the response; may be empty. If multiple dimensions are requested, the breakdown is along the Cartesian product of the requested dimensions.',
            ),
          ),
        ),
        creativeId: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The ID of the creative on which to filter; optional. This field may be set only for a filter set that accesses account-level troubleshooting data, for example, one whose name matches the `bidders/*/accounts/*/filterSets/*` pattern.',
            ),
          ),
        ),
        dealId: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The ID of the deal on which to filter; optional. This field may be set only for a filter set that accesses account-level troubleshooting data, for example, one whose name matches the `bidders/*/accounts/*/filterSets/*` pattern.',
            ),
          ),
        ),
        environment: v.optional(
          v.pipe(
            v.picklist(['ENVIRONMENT_UNSPECIFIED', 'WEB', 'APP']),
            v.description('The environment on which to filter; optional.'),
          ),
        ),
        format: v.optional(
          v.pipe(
            v.picklist([
              'FORMAT_UNSPECIFIED',
              'NATIVE_DISPLAY',
              'NATIVE_VIDEO',
              'NON_NATIVE_DISPLAY',
              'NON_NATIVE_VIDEO',
            ]),
            v.description('Creative format bidded on or allowed to bid on, can be empty.'),
          ),
        ),
        formats: v.optional(
          v.pipe(
            v.array(
              v.picklist([
                'FORMAT_UNSPECIFIED',
                'NATIVE_DISPLAY',
                'NATIVE_VIDEO',
                'NON_NATIVE_DISPLAY',
                'NON_NATIVE_VIDEO',
              ]),
            ),
            v.description(
              'Creative formats bidded on or allowed to bid on, can be empty. Although this field is a list, it can only be populated with a single item. A HTTP 400 bad request error will be returned in the response if you specify multiple items.',
            ),
          ),
        ),
        name: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'A user-defined name of the filter set. Filter set names must be unique globally and match one of the patterns: - `bidders/*/filterSets/*` (for accessing bidder-level troubleshooting data) - `bidders/*/accounts/*/filterSets/*` (for accessing account-level troubleshooting data) This field is required in create operations.',
            ),
          ),
        ),
        platforms: v.optional(
          v.pipe(
            v.array(v.picklist(['PLATFORM_UNSPECIFIED', 'DESKTOP', 'TABLET', 'MOBILE'])),
            v.description(
              'The list of platforms on which to filter; may be empty. The filters represented by multiple platforms are ORed together (for example, if non-empty, results must match any one of the platforms).',
            ),
          ),
        ),
        publisherIdentifiers: v.optional(
          v.pipe(
            v.array(v.string()),
            v.description(
              'For Open Bidding partners only. The list of publisher identifiers on which to filter; may be empty. The filters represented by multiple publisher identifiers are ORed together.',
            ),
          ),
        ),
        realtimeTimeRange: v.optional(
          v.pipe(
            RealtimeTimeRangeSchema,
            v.description(
              'An open-ended realtime time range, defined by the aggregation start timestamp.',
            ),
          ),
        ),
        relativeDateRange: v.optional(
          v.pipe(
            RelativeDateRangeSchema,
            v.description(
              'A relative date range, defined by an offset from today and a duration. Interpreted relative to Pacific time zone.',
            ),
          ),
        ),
        sellerNetworkIds: v.optional(
          v.pipe(
            v.array(
              v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            ),
            v.description(
              'For Authorized Buyers only. The list of IDs of the seller (publisher) networks on which to filter; may be empty. The filters represented by multiple seller network IDs are ORed together (for example, if non-empty, results must match any one of the publisher networks). See [seller-network-ids](https://developers.google.com/authorized-buyers/rtb/downloads/seller-network-ids) file for the set of existing seller network IDs.',
            ),
          ),
        ),
        timeSeriesGranularity: v.optional(
          v.pipe(
            v.picklist(['TIME_SERIES_GRANULARITY_UNSPECIFIED', 'HOURLY', 'DAILY']),
            v.description(
              'The granularity of time intervals if a time series breakdown is preferred; optional.',
            ),
          ),
        ),
      }),
    )
    .output(FilterSetSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
