import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          accountId: Schema.String,
          pageSize: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          pageToken: Schema.optionalKey(Schema.String),
          partnerClientId: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ListClientsResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2beta1AccountsAccountIdClients: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          accountId: Schema.String,
          clientAccountId: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The globally-unique numerical ID of the client. The value of this field is ignored in create and update operations.',
            }),
          ),
          clientName: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Name used to represent this client to publishers. You may have multiple clients that map to the same entity, but for each client the combination of `clientName` and entity must be unique. You can specify this field as empty. Maximum length of 255 characters is allowed.',
            }),
          ),
          entityId: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Numerical identifier of the client entity. The entity can be an advertiser, a brand, or an agency. This identifier is unique among all the entities with the same type. The value of this field is ignored if the entity type is not provided. A list of all known advertisers with their identifiers is available in the [advertisers.txt](https://storage.googleapis.com/adx-rtb-dictionaries/advertisers.txt) file. A list of all known brands with their identifiers is available in the [brands.txt](https://storage.googleapis.com/adx-rtb-dictionaries/brands.txt) file. A list of all known agencies with their identifiers is available in the [agencies.txt](https://storage.googleapis.com/adx-rtb-dictionaries/agencies.txt) file.',
            }),
          ),
          entityName: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The name of the entity. This field is automatically fetched based on the type and ID. The value of this field is ignored in create and update operations.',
            }),
          ),
          entityType: Schema.optionalKey(
            Schema.Literals([
              'ENTITY_TYPE_UNSPECIFIED',
              'ADVERTISER',
              'BRAND',
              'AGENCY',
              'ENTITY_TYPE_UNCLASSIFIED',
            ]).annotate({
              description:
                'An optional field for specifying the type of the client entity: `ADVERTISER`, `BRAND`, or `AGENCY`.',
            }),
          ),
          partnerClientId: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Optional arbitrary unique identifier of this client buyer from the standpoint of its Ad Exchange sponsor buyer. This field can be used to associate a client buyer with the identifier in the namespace of its sponsor buyer, lookup client buyers by that identifier and verify whether an Ad Exchange counterpart of a given client buyer already exists. If present, must be unique among all the client buyers for its Ad Exchange sponsor buyer.',
            }),
          ),
          role: Schema.optionalKey(
            Schema.Literals([
              'CLIENT_ROLE_UNSPECIFIED',
              'CLIENT_DEAL_VIEWER',
              'CLIENT_DEAL_NEGOTIATOR',
              'CLIENT_DEAL_APPROVER',
            ]).annotate({
              description:
                'The role which is assigned to the client buyer. Each role implies a set of permissions granted to the client. Must be one of `CLIENT_DEAL_VIEWER`, `CLIENT_DEAL_NEGOTIATOR` or `CLIENT_DEAL_APPROVER`.',
            }),
          ),
          status: Schema.optionalKey(
            Schema.Literals(['CLIENT_STATUS_UNSPECIFIED', 'DISABLED', 'ACTIVE']).annotate({
              description: 'The status of the client buyer.',
            }),
          ),
          visibleToSeller: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'Whether the client buyer will be visible to sellers.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ClientSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2beta1AccountsAccountIdClientsClientAccountId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          accountId: Schema.String,
          clientAccountId: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ClientSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV2beta1AccountsAccountIdClientsClientAccountId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          accountId: Schema.String,
          clientAccountId: Schema.String,
          clientName: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Name used to represent this client to publishers. You may have multiple clients that map to the same entity, but for each client the combination of `clientName` and entity must be unique. You can specify this field as empty. Maximum length of 255 characters is allowed.',
            }),
          ),
          entityId: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Numerical identifier of the client entity. The entity can be an advertiser, a brand, or an agency. This identifier is unique among all the entities with the same type. The value of this field is ignored if the entity type is not provided. A list of all known advertisers with their identifiers is available in the [advertisers.txt](https://storage.googleapis.com/adx-rtb-dictionaries/advertisers.txt) file. A list of all known brands with their identifiers is available in the [brands.txt](https://storage.googleapis.com/adx-rtb-dictionaries/brands.txt) file. A list of all known agencies with their identifiers is available in the [agencies.txt](https://storage.googleapis.com/adx-rtb-dictionaries/agencies.txt) file.',
            }),
          ),
          entityName: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The name of the entity. This field is automatically fetched based on the type and ID. The value of this field is ignored in create and update operations.',
            }),
          ),
          entityType: Schema.optionalKey(
            Schema.Literals([
              'ENTITY_TYPE_UNSPECIFIED',
              'ADVERTISER',
              'BRAND',
              'AGENCY',
              'ENTITY_TYPE_UNCLASSIFIED',
            ]).annotate({
              description:
                'An optional field for specifying the type of the client entity: `ADVERTISER`, `BRAND`, or `AGENCY`.',
            }),
          ),
          partnerClientId: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Optional arbitrary unique identifier of this client buyer from the standpoint of its Ad Exchange sponsor buyer. This field can be used to associate a client buyer with the identifier in the namespace of its sponsor buyer, lookup client buyers by that identifier and verify whether an Ad Exchange counterpart of a given client buyer already exists. If present, must be unique among all the client buyers for its Ad Exchange sponsor buyer.',
            }),
          ),
          role: Schema.optionalKey(
            Schema.Literals([
              'CLIENT_ROLE_UNSPECIFIED',
              'CLIENT_DEAL_VIEWER',
              'CLIENT_DEAL_NEGOTIATOR',
              'CLIENT_DEAL_APPROVER',
            ]).annotate({
              description:
                'The role which is assigned to the client buyer. Each role implies a set of permissions granted to the client. Must be one of `CLIENT_DEAL_VIEWER`, `CLIENT_DEAL_NEGOTIATOR` or `CLIENT_DEAL_APPROVER`.',
            }),
          ),
          status: Schema.optionalKey(
            Schema.Literals(['CLIENT_STATUS_UNSPECIFIED', 'DISABLED', 'ACTIVE']).annotate({
              description: 'The status of the client buyer.',
            }),
          ),
          visibleToSeller: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'Whether the client buyer will be visible to sellers.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ClientSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2beta1AccountsAccountIdClientsClientAccountIdInvitations: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          accountId: Schema.String,
          clientAccountId: Schema.String,
          pageSize: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          pageToken: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ListClientUserInvitationsResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2beta1AccountsAccountIdClientsClientAccountIdInvitations: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          accountId: Schema.String,
          clientAccountId: Schema.String,
          email: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The email address to which the invitation is sent. Email addresses should be unique among all client users under each sponsor buyer.',
            }),
          ),
          invitationId: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The unique numerical ID of the invitation that is sent to the user. The value of this field is ignored in create operations.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ClientUserInvitationSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2beta1AccountsAccountIdClientsClientAccountIdInvitationsInvitationId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          accountId: Schema.String,
          clientAccountId: Schema.String,
          invitationId: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ClientUserInvitationSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2beta1AccountsAccountIdClientsClientAccountIdUsers: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          accountId: Schema.String,
          clientAccountId: Schema.String,
          pageSize: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          pageToken: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ListClientUsersResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2beta1AccountsAccountIdClientsClientAccountIdUsersUserId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          accountId: Schema.String,
          clientAccountId: Schema.String,
          userId: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ClientUserSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV2beta1AccountsAccountIdClientsClientAccountIdUsersUserId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          accountId: Schema.String,
          clientAccountId: Schema.String,
          userId: Schema.String,
          email: Schema.optionalKey(
            Schema.String.annotate({
              description:
                "User's email address. The value of this field is ignored in an update operation.",
            }),
          ),
          status: Schema.optionalKey(
            Schema.Literals(['USER_STATUS_UNSPECIFIED', 'PENDING', 'ACTIVE', 'DISABLED']).annotate({
              description: 'The status of the client user.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ClientUserSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2beta1AccountsAccountIdCreatives: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          accountId: Schema.String,
          pageSize: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          pageToken: Schema.optionalKey(Schema.String),
          query: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ListCreativesResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2beta1AccountsAccountIdCreatives: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          accountId: Schema.String,
          duplicateIdMode: Schema.optionalKey(
            Schema.Literals(['NO_DUPLICATES', 'FORCE_ENABLE_DUPLICATE_IDS']),
          ),
          adChoicesDestinationUrl: Schema.optionalKey(
            Schema.String.annotate({ description: 'The link to AdChoices destination page.' }),
          ),
          adTechnologyProviders: Schema.optionalKey(
            AdTechnologyProvidersSchema.annotate({
              description: 'Output only. The detected ad technology providers.',
            }),
          ),
          advertiserName: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The name of the company being advertised in the creative.',
            }),
          ),
          agencyId: Schema.optionalKey(
            Schema.String.annotate({ description: 'The agency ID for this creative.' }),
          ),
          apiUpdateTime: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Output only. The last update timestamp of the creative through the API.',
            }),
          ),
          attributes: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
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
            ).annotate({
              description:
                'All attributes for the ads that may be shown from this creative. Can be used to filter the response of the creatives.list method.',
            }),
          ),
          clickThroughUrls: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description: 'The set of destination URLs for the creative.',
            }),
          ),
          corrections: Schema.optionalKey(
            Schema.Array(CorrectionSchema).annotate({
              description: 'Output only. Shows any corrections that were applied to this creative.',
            }),
          ),
          creativeId: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The buyer-defined creative ID of this creative. Can be used to filter the response of the creatives.list method.',
            }),
          ),
          dealsStatus: Schema.optionalKey(
            Schema.Literals([
              'STATUS_UNSPECIFIED',
              'NOT_CHECKED',
              'CONDITIONALLY_APPROVED',
              'APPROVED',
              'DISAPPROVED',
              'PENDING_REVIEW',
              'STATUS_TYPE_UNSPECIFIED',
            ]).annotate({
              description:
                "Output only. The top-level deals status of this creative. If disapproved, an entry for 'auctionType=DIRECT_DEALS' (or 'ALL') in serving_restrictions will also exist. Note that this may be nuanced with other contextual restrictions, in which case, it may be preferable to read from serving_restrictions directly. Can be used to filter the response of the creatives.list method.",
            }),
          ),
          declaredClickThroughUrls: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description: 'The set of declared destination URLs for the creative.',
            }),
          ),
          detectedAdvertiserIds: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description: 'Output only. Detected advertiser IDs, if any.',
            }),
          ),
          detectedDomains: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description: 'Output only. The detected domains for this creative.',
            }),
          ),
          detectedLanguages: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description:
                'Output only. The detected languages for this creative. The order is arbitrary. The codes are 2 or 5 characters and are documented at https://developers.google.com/adwords/api/docs/appendix/languagecodes.',
            }),
          ),
          detectedProductCategories: Schema.optionalKey(
            Schema.Array(Schema.Number.check(Schema.isInt32())).annotate({
              description:
                'Output only. Detected product categories, if any. See the ad-product-categories.txt file in the technical documentation for a list of IDs.',
            }),
          ),
          detectedSensitiveCategories: Schema.optionalKey(
            Schema.Array(Schema.Number.check(Schema.isInt32())).annotate({
              description:
                'Output only. Detected sensitive categories, if any. See the ad-sensitive-categories.txt file in the technical documentation for a list of IDs. You should use these IDs along with the excluded-sensitive-category field in the bid request to filter your bids.',
            }),
          ),
          html: Schema.optionalKey(
            HtmlContentSchema.annotate({ description: 'An HTML creative.' }),
          ),
          impressionTrackingUrls: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description: 'The set of URLs to be called to record an impression.',
            }),
          ),
          native: Schema.optionalKey(
            NativeContentSchema.annotate({ description: 'A native creative.' }),
          ),
          openAuctionStatus: Schema.optionalKey(
            Schema.Literals([
              'STATUS_UNSPECIFIED',
              'NOT_CHECKED',
              'CONDITIONALLY_APPROVED',
              'APPROVED',
              'DISAPPROVED',
              'PENDING_REVIEW',
              'STATUS_TYPE_UNSPECIFIED',
            ]).annotate({
              description:
                "Output only. The top-level open auction status of this creative. If disapproved, an entry for 'auctionType = OPEN_AUCTION' (or 'ALL') in serving_restrictions will also exist. Note that this may be nuanced with other contextual restrictions, in which case, it may be preferable to read from serving_restrictions directly. Can be used to filter the response of the creatives.list method.",
            }),
          ),
          restrictedCategories: Schema.optionalKey(
            Schema.Array(Schema.Literals(['NO_RESTRICTED_CATEGORIES', 'ALCOHOL'])).annotate({
              description:
                'All restricted categories for the ads that may be shown from this creative.',
            }),
          ),
          servingRestrictions: Schema.optionalKey(
            Schema.Array(ServingRestrictionSchema).annotate({
              description:
                'Output only. The granular status of this ad in specific contexts. A context here relates to where something ultimately serves (for example, a physical location, a platform, an HTTPS versus HTTP request, or the type of auction).',
            }),
          ),
          vendorIds: Schema.optionalKey(
            Schema.Array(Schema.Number.check(Schema.isInt32())).annotate({
              description:
                'All vendor IDs for the ads that may be shown from this creative. See https://storage.googleapis.com/adx-rtb-dictionaries/vendors.txt for possible values.',
            }),
          ),
          version: Schema.optionalKey(
            Schema.Number.check(Schema.isInt32()).annotate({
              description: 'Output only. The version of this creative.',
            }),
          ),
          video: Schema.optionalKey(
            VideoContentSchema.annotate({ description: 'A video creative.' }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CreativeSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2beta1AccountsAccountIdCreativesCreativeId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          accountId: Schema.String,
          creativeId: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CreativeSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV2beta1AccountsAccountIdCreativesCreativeId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          accountId: Schema.String,
          creativeId: Schema.String,
          adChoicesDestinationUrl: Schema.optionalKey(
            Schema.String.annotate({ description: 'The link to AdChoices destination page.' }),
          ),
          adTechnologyProviders: Schema.optionalKey(
            AdTechnologyProvidersSchema.annotate({
              description: 'Output only. The detected ad technology providers.',
            }),
          ),
          advertiserName: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The name of the company being advertised in the creative.',
            }),
          ),
          agencyId: Schema.optionalKey(
            Schema.String.annotate({ description: 'The agency ID for this creative.' }),
          ),
          apiUpdateTime: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Output only. The last update timestamp of the creative through the API.',
            }),
          ),
          attributes: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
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
            ).annotate({
              description:
                'All attributes for the ads that may be shown from this creative. Can be used to filter the response of the creatives.list method.',
            }),
          ),
          clickThroughUrls: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description: 'The set of destination URLs for the creative.',
            }),
          ),
          corrections: Schema.optionalKey(
            Schema.Array(CorrectionSchema).annotate({
              description: 'Output only. Shows any corrections that were applied to this creative.',
            }),
          ),
          dealsStatus: Schema.optionalKey(
            Schema.Literals([
              'STATUS_UNSPECIFIED',
              'NOT_CHECKED',
              'CONDITIONALLY_APPROVED',
              'APPROVED',
              'DISAPPROVED',
              'PENDING_REVIEW',
              'STATUS_TYPE_UNSPECIFIED',
            ]).annotate({
              description:
                "Output only. The top-level deals status of this creative. If disapproved, an entry for 'auctionType=DIRECT_DEALS' (or 'ALL') in serving_restrictions will also exist. Note that this may be nuanced with other contextual restrictions, in which case, it may be preferable to read from serving_restrictions directly. Can be used to filter the response of the creatives.list method.",
            }),
          ),
          declaredClickThroughUrls: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description: 'The set of declared destination URLs for the creative.',
            }),
          ),
          detectedAdvertiserIds: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description: 'Output only. Detected advertiser IDs, if any.',
            }),
          ),
          detectedDomains: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description: 'Output only. The detected domains for this creative.',
            }),
          ),
          detectedLanguages: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description:
                'Output only. The detected languages for this creative. The order is arbitrary. The codes are 2 or 5 characters and are documented at https://developers.google.com/adwords/api/docs/appendix/languagecodes.',
            }),
          ),
          detectedProductCategories: Schema.optionalKey(
            Schema.Array(Schema.Number.check(Schema.isInt32())).annotate({
              description:
                'Output only. Detected product categories, if any. See the ad-product-categories.txt file in the technical documentation for a list of IDs.',
            }),
          ),
          detectedSensitiveCategories: Schema.optionalKey(
            Schema.Array(Schema.Number.check(Schema.isInt32())).annotate({
              description:
                'Output only. Detected sensitive categories, if any. See the ad-sensitive-categories.txt file in the technical documentation for a list of IDs. You should use these IDs along with the excluded-sensitive-category field in the bid request to filter your bids.',
            }),
          ),
          html: Schema.optionalKey(
            HtmlContentSchema.annotate({ description: 'An HTML creative.' }),
          ),
          impressionTrackingUrls: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description: 'The set of URLs to be called to record an impression.',
            }),
          ),
          native: Schema.optionalKey(
            NativeContentSchema.annotate({ description: 'A native creative.' }),
          ),
          openAuctionStatus: Schema.optionalKey(
            Schema.Literals([
              'STATUS_UNSPECIFIED',
              'NOT_CHECKED',
              'CONDITIONALLY_APPROVED',
              'APPROVED',
              'DISAPPROVED',
              'PENDING_REVIEW',
              'STATUS_TYPE_UNSPECIFIED',
            ]).annotate({
              description:
                "Output only. The top-level open auction status of this creative. If disapproved, an entry for 'auctionType = OPEN_AUCTION' (or 'ALL') in serving_restrictions will also exist. Note that this may be nuanced with other contextual restrictions, in which case, it may be preferable to read from serving_restrictions directly. Can be used to filter the response of the creatives.list method.",
            }),
          ),
          restrictedCategories: Schema.optionalKey(
            Schema.Array(Schema.Literals(['NO_RESTRICTED_CATEGORIES', 'ALCOHOL'])).annotate({
              description:
                'All restricted categories for the ads that may be shown from this creative.',
            }),
          ),
          servingRestrictions: Schema.optionalKey(
            Schema.Array(ServingRestrictionSchema).annotate({
              description:
                'Output only. The granular status of this ad in specific contexts. A context here relates to where something ultimately serves (for example, a physical location, a platform, an HTTPS versus HTTP request, or the type of auction).',
            }),
          ),
          vendorIds: Schema.optionalKey(
            Schema.Array(Schema.Number.check(Schema.isInt32())).annotate({
              description:
                'All vendor IDs for the ads that may be shown from this creative. See https://storage.googleapis.com/adx-rtb-dictionaries/vendors.txt for possible values.',
            }),
          ),
          version: Schema.optionalKey(
            Schema.Number.check(Schema.isInt32()).annotate({
              description: 'Output only. The version of this creative.',
            }),
          ),
          video: Schema.optionalKey(
            VideoContentSchema.annotate({ description: 'A video creative.' }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CreativeSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2beta1AccountsAccountIdCreativesCreativeIdDealAssociations: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          accountId: Schema.String,
          creativeId: Schema.String,
          pageSize: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          pageToken: Schema.optionalKey(Schema.String),
          query: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ListDealAssociationsResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2beta1AccountsAccountIdCreativesCreativeIdDealAssociationsAdd: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          accountId: Schema.String,
          creativeId: Schema.String,
          association: Schema.optionalKey(
            CreativeDealAssociationSchema.annotate({
              description: 'The association between a creative and a deal that should be added.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(EmptySchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2beta1AccountsAccountIdCreativesCreativeIdDealAssociationsRemove: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          accountId: Schema.String,
          creativeId: Schema.String,
          association: Schema.optionalKey(
            CreativeDealAssociationSchema.annotate({
              description: 'The association between a creative and a deal that should be removed.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(EmptySchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2beta1AccountsAccountIdCreativesCreativeIdStopWatching: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          accountId: Schema.String,
          creativeId: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(EmptySchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2beta1AccountsAccountIdCreativesCreativeIdWatch: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          accountId: Schema.String,
          creativeId: Schema.String,
          topic: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The Pub/Sub topic to publish notifications to. This topic must already exist and must give permission to ad-exchange-buyside-reports@google.com to write to the topic. This should be the full resource name in "projects/{project_id}/topics/{topic_id}" format.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(EmptySchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2beta1AccountsAccountIdFinalizedProposals: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          accountId: Schema.String,
          filter: Schema.optionalKey(Schema.String),
          filterSyntax: Schema.optionalKey(
            Schema.Literals(['FILTER_SYNTAX_UNSPECIFIED', 'PQL', 'LIST_FILTER']),
          ),
          pageSize: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          pageToken: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ListProposalsResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2beta1AccountsAccountIdFinalizedProposalsProposalIdPause: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          accountId: Schema.String,
          proposalId: Schema.String,
          externalDealIds: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description:
                "The external_deal_id's of the deals to be paused. If empty, all the deals in the proposal will be paused.",
            }),
          ),
          reason: Schema.optionalKey(
            Schema.String.annotate({
              description:
                "The reason why the deals are being paused. This human readable message will be displayed in the seller's UI. (Max length: 1000 unicode code units.)",
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ProposalSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2beta1AccountsAccountIdFinalizedProposalsProposalIdResume: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          accountId: Schema.String,
          proposalId: Schema.String,
          externalDealIds: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description:
                "The external_deal_id's of the deals to resume. If empty, all the deals in the proposal will be resumed.",
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ProposalSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2beta1AccountsAccountIdProducts: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          accountId: Schema.String,
          filter: Schema.optionalKey(Schema.String),
          pageSize: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          pageToken: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ListProductsResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2beta1AccountsAccountIdProductsProductId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          accountId: Schema.String,
          productId: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ProductSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2beta1AccountsAccountIdProposals: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          accountId: Schema.String,
          filter: Schema.optionalKey(Schema.String),
          filterSyntax: Schema.optionalKey(
            Schema.Literals(['FILTER_SYNTAX_UNSPECIFIED', 'PQL', 'LIST_FILTER']),
          ),
          pageSize: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          pageToken: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ListProposalsResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2beta1AccountsAccountIdProposals: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          accountId: Schema.String,
          billedBuyer: Schema.optionalKey(
            BuyerSchema.annotate({
              description:
                'Output only. Reference to the buyer that will get billed for this proposal.',
              readOnly: true,
            }),
          ),
          buyer: Schema.optionalKey(
            BuyerSchema.annotate({
              description:
                'Reference to the buyer on the proposal. Note: This field may be set only when creating the resource. Modifying this field while updating the resource will result in an error.',
            }),
          ),
          buyerContacts: Schema.optionalKey(
            Schema.Array(ContactInformationSchema).annotate({
              description: 'Contact information for the buyer.',
            }),
          ),
          buyerPrivateData: Schema.optionalKey(
            PrivateDataSchema.annotate({
              description: 'Private data for buyer. (hidden from seller).',
            }),
          ),
          deals: Schema.optionalKey(
            Schema.Array(DealSchema).annotate({
              description:
                'The deals associated with this proposal. For Private Auction proposals (whose deals have NonGuaranteedAuctionTerms), there will only be one deal.',
            }),
          ),
          displayName: Schema.optionalKey(
            Schema.String.annotate({ description: 'The name for the proposal.' }),
          ),
          isRenegotiating: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'Output only. True if the proposal is being renegotiated.',
              readOnly: true,
            }),
          ),
          isSetupComplete: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'Output only. True, if the buyside inventory setup is complete for this proposal.',
              readOnly: true,
            }),
          ),
          lastUpdaterOrCommentorRole: Schema.optionalKey(
            Schema.Literals(['BUYER_SELLER_ROLE_UNSPECIFIED', 'BUYER', 'SELLER']).annotate({
              description:
                'Output only. The role of the last user that either updated the proposal or left a comment.',
              readOnly: true,
            }),
          ),
          notes: Schema.optionalKey(
            Schema.Array(NoteSchema).annotate({
              description: 'Output only. The notes associated with this proposal.',
              readOnly: true,
            }),
          ),
          originatorRole: Schema.optionalKey(
            Schema.Literals(['BUYER_SELLER_ROLE_UNSPECIFIED', 'BUYER', 'SELLER']).annotate({
              description: 'Output only. Indicates whether the buyer/seller created the proposal.',
              readOnly: true,
            }),
          ),
          privateAuctionId: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Output only. Private auction ID if this proposal is a private auction proposal.',
              readOnly: true,
            }),
          ),
          proposalId: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Output only. The unique ID of the proposal.',
              readOnly: true,
            }),
          ),
          proposalRevision: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Output only. The revision number for the proposal. Each update to the proposal or the deal causes the proposal revision number to auto-increment. The buyer keeps track of the last revision number they know of and pass it in when making an update. If the head revision number on the server has since incremented, then an ABORTED error is returned during the update operation to let the buyer know that a subsequent update was made.',
              readOnly: true,
            }),
          ),
          proposalState: Schema.optionalKey(
            Schema.Literals([
              'PROPOSAL_STATE_UNSPECIFIED',
              'PROPOSED',
              'BUYER_ACCEPTED',
              'SELLER_ACCEPTED',
              'CANCELED',
              'FINALIZED',
            ]).annotate({
              description: 'Output only. The current state of the proposal.',
              readOnly: true,
            }),
          ),
          seller: Schema.optionalKey(
            SellerSchema.annotate({
              description:
                'Reference to the seller on the proposal. Note: This field may be set only when creating the resource. Modifying this field while updating the resource will result in an error.',
            }),
          ),
          sellerContacts: Schema.optionalKey(
            Schema.Array(ContactInformationSchema).annotate({
              description: 'Output only. Contact information for the seller.',
              readOnly: true,
            }),
          ),
          termsAndConditions: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Output only. The terms and conditions set by the publisher for this proposal.',
              readOnly: true,
            }),
          ),
          updateTime: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Output only. The time when the proposal was last revised.',
              readOnly: true,
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ProposalSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2beta1AccountsAccountIdProposalsProposalId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          accountId: Schema.String,
          proposalId: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ProposalSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV2beta1AccountsAccountIdProposalsProposalId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          accountId: Schema.String,
          proposalId: Schema.String,
          billedBuyer: Schema.optionalKey(
            BuyerSchema.annotate({
              description:
                'Output only. Reference to the buyer that will get billed for this proposal.',
              readOnly: true,
            }),
          ),
          buyer: Schema.optionalKey(
            BuyerSchema.annotate({
              description:
                'Reference to the buyer on the proposal. Note: This field may be set only when creating the resource. Modifying this field while updating the resource will result in an error.',
            }),
          ),
          buyerContacts: Schema.optionalKey(
            Schema.Array(ContactInformationSchema).annotate({
              description: 'Contact information for the buyer.',
            }),
          ),
          buyerPrivateData: Schema.optionalKey(
            PrivateDataSchema.annotate({
              description: 'Private data for buyer. (hidden from seller).',
            }),
          ),
          deals: Schema.optionalKey(
            Schema.Array(DealSchema).annotate({
              description:
                'The deals associated with this proposal. For Private Auction proposals (whose deals have NonGuaranteedAuctionTerms), there will only be one deal.',
            }),
          ),
          displayName: Schema.optionalKey(
            Schema.String.annotate({ description: 'The name for the proposal.' }),
          ),
          isRenegotiating: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'Output only. True if the proposal is being renegotiated.',
              readOnly: true,
            }),
          ),
          isSetupComplete: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'Output only. True, if the buyside inventory setup is complete for this proposal.',
              readOnly: true,
            }),
          ),
          lastUpdaterOrCommentorRole: Schema.optionalKey(
            Schema.Literals(['BUYER_SELLER_ROLE_UNSPECIFIED', 'BUYER', 'SELLER']).annotate({
              description:
                'Output only. The role of the last user that either updated the proposal or left a comment.',
              readOnly: true,
            }),
          ),
          notes: Schema.optionalKey(
            Schema.Array(NoteSchema).annotate({
              description: 'Output only. The notes associated with this proposal.',
              readOnly: true,
            }),
          ),
          originatorRole: Schema.optionalKey(
            Schema.Literals(['BUYER_SELLER_ROLE_UNSPECIFIED', 'BUYER', 'SELLER']).annotate({
              description: 'Output only. Indicates whether the buyer/seller created the proposal.',
              readOnly: true,
            }),
          ),
          privateAuctionId: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Output only. Private auction ID if this proposal is a private auction proposal.',
              readOnly: true,
            }),
          ),
          proposalRevision: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Output only. The revision number for the proposal. Each update to the proposal or the deal causes the proposal revision number to auto-increment. The buyer keeps track of the last revision number they know of and pass it in when making an update. If the head revision number on the server has since incremented, then an ABORTED error is returned during the update operation to let the buyer know that a subsequent update was made.',
              readOnly: true,
            }),
          ),
          proposalState: Schema.optionalKey(
            Schema.Literals([
              'PROPOSAL_STATE_UNSPECIFIED',
              'PROPOSED',
              'BUYER_ACCEPTED',
              'SELLER_ACCEPTED',
              'CANCELED',
              'FINALIZED',
            ]).annotate({
              description: 'Output only. The current state of the proposal.',
              readOnly: true,
            }),
          ),
          seller: Schema.optionalKey(
            SellerSchema.annotate({
              description:
                'Reference to the seller on the proposal. Note: This field may be set only when creating the resource. Modifying this field while updating the resource will result in an error.',
            }),
          ),
          sellerContacts: Schema.optionalKey(
            Schema.Array(ContactInformationSchema).annotate({
              description: 'Output only. Contact information for the seller.',
              readOnly: true,
            }),
          ),
          termsAndConditions: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Output only. The terms and conditions set by the publisher for this proposal.',
              readOnly: true,
            }),
          ),
          updateTime: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Output only. The time when the proposal was last revised.',
              readOnly: true,
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ProposalSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2beta1AccountsAccountIdProposalsProposalIdAccept: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          accountId: Schema.String,
          proposalId: Schema.String,
          proposalRevision: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The last known client revision number of the proposal.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ProposalSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2beta1AccountsAccountIdProposalsProposalIdAddNote: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          accountId: Schema.String,
          proposalId: Schema.String,
          note: Schema.optionalKey(
            NoteSchema.annotate({ description: 'Details of the note to add.' }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(NoteSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2beta1AccountsAccountIdProposalsProposalIdCancelNegotiation: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          accountId: Schema.String,
          proposalId: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ProposalSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2beta1AccountsAccountIdProposalsProposalIdCompleteSetup: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          accountId: Schema.String,
          proposalId: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ProposalSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2beta1AccountsAccountIdProposalsProposalIdPause: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          accountId: Schema.String,
          proposalId: Schema.String,
          reason: Schema.optionalKey(
            Schema.String.annotate({
              description:
                "The reason why the proposal is being paused. This human readable message will be displayed in the seller's UI. (Max length: 1000 unicode code units.)",
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ProposalSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2beta1AccountsAccountIdProposalsProposalIdResume: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          accountId: Schema.String,
          proposalId: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ProposalSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2beta1AccountsAccountIdPublisherProfiles: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          accountId: Schema.String,
          pageSize: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          pageToken: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ListPublisherProfilesResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2beta1AccountsAccountIdPublisherProfilesPublisherProfileId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          accountId: Schema.String,
          publisherProfileId: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PublisherProfileSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2beta1FilterSetNameBidMetrics: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          filterSetName: Schema.String,
          pageSize: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          pageToken: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ListBidMetricsResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2beta1FilterSetNameBidResponseErrors: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          filterSetName: Schema.String,
          pageSize: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          pageToken: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ListBidResponseErrorsResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2beta1FilterSetNameBidResponsesWithoutBids: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          filterSetName: Schema.String,
          pageSize: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          pageToken: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ListBidResponsesWithoutBidsResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2beta1FilterSetNameFilteredBidRequests: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          filterSetName: Schema.String,
          pageSize: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          pageToken: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ListFilteredBidRequestsResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2beta1FilterSetNameFilteredBids: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          filterSetName: Schema.String,
          pageSize: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          pageToken: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ListFilteredBidsResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2beta1FilterSetNameFilteredBidsCreativeStatusIdCreatives: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          filterSetName: Schema.String,
          creativeStatusId: Schema.Number.check(Schema.isInt()),
          pageSize: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          pageToken: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ListCreativeStatusBreakdownByCreativeResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2beta1FilterSetNameFilteredBidsCreativeStatusIdDetails: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          filterSetName: Schema.String,
          creativeStatusId: Schema.Number.check(Schema.isInt()),
          pageSize: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          pageToken: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ListCreativeStatusBreakdownByDetailResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2beta1FilterSetNameImpressionMetrics: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          filterSetName: Schema.String,
          pageSize: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          pageToken: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ListImpressionMetricsResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2beta1FilterSetNameLosingBids: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          filterSetName: Schema.String,
          pageSize: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          pageToken: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ListLosingBidsResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2beta1FilterSetNameNonBillableWinningBids: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          filterSetName: Schema.String,
          pageSize: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          pageToken: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ListNonBillableWinningBidsResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2beta1Name: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          name: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(FilterSetSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV2beta1Name: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          name: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(EmptySchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2beta1OwnerNameFilterSets: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          ownerName: Schema.String,
          pageSize: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          pageToken: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ListFilterSetsResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2beta1OwnerNameFilterSets: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          ownerName: Schema.String,
          isTransient: Schema.optionalKey(Schema.Boolean),
          absoluteDateRange: Schema.optionalKey(
            AbsoluteDateRangeSchema.annotate({
              description:
                'An absolute date range, defined by a start date and an end date. Interpreted relative to Pacific time zone.',
            }),
          ),
          breakdownDimensions: Schema.optionalKey(
            Schema.Array(
              Schema.Literals(['BREAKDOWN_DIMENSION_UNSPECIFIED', 'PUBLISHER_IDENTIFIER']),
            ).annotate({
              description:
                'The set of dimensions along which to break down the response; may be empty. If multiple dimensions are requested, the breakdown is along the Cartesian product of the requested dimensions.',
            }),
          ),
          creativeId: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The ID of the creative on which to filter; optional. This field may be set only for a filter set that accesses account-level troubleshooting data, for example, one whose name matches the `bidders/*/accounts/*/filterSets/*` pattern.',
            }),
          ),
          dealId: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The ID of the deal on which to filter; optional. This field may be set only for a filter set that accesses account-level troubleshooting data, for example, one whose name matches the `bidders/*/accounts/*/filterSets/*` pattern.',
            }),
          ),
          environment: Schema.optionalKey(
            Schema.Literals(['ENVIRONMENT_UNSPECIFIED', 'WEB', 'APP']).annotate({
              description: 'The environment on which to filter; optional.',
            }),
          ),
          format: Schema.optionalKey(
            Schema.Literals([
              'FORMAT_UNSPECIFIED',
              'NATIVE_DISPLAY',
              'NATIVE_VIDEO',
              'NON_NATIVE_DISPLAY',
              'NON_NATIVE_VIDEO',
            ]).annotate({
              description: 'Creative format bidded on or allowed to bid on, can be empty.',
            }),
          ),
          formats: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
                'FORMAT_UNSPECIFIED',
                'NATIVE_DISPLAY',
                'NATIVE_VIDEO',
                'NON_NATIVE_DISPLAY',
                'NON_NATIVE_VIDEO',
              ]),
            ).annotate({
              description:
                'Creative formats bidded on or allowed to bid on, can be empty. Although this field is a list, it can only be populated with a single item. A HTTP 400 bad request error will be returned in the response if you specify multiple items.',
            }),
          ),
          name: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'A user-defined name of the filter set. Filter set names must be unique globally and match one of the patterns: - `bidders/*/filterSets/*` (for accessing bidder-level troubleshooting data) - `bidders/*/accounts/*/filterSets/*` (for accessing account-level troubleshooting data) This field is required in create operations.',
            }),
          ),
          platforms: Schema.optionalKey(
            Schema.Array(
              Schema.Literals(['PLATFORM_UNSPECIFIED', 'DESKTOP', 'TABLET', 'MOBILE']),
            ).annotate({
              description:
                'The list of platforms on which to filter; may be empty. The filters represented by multiple platforms are ORed together (for example, if non-empty, results must match any one of the platforms).',
            }),
          ),
          publisherIdentifiers: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description:
                'For Open Bidding partners only. The list of publisher identifiers on which to filter; may be empty. The filters represented by multiple publisher identifiers are ORed together.',
            }),
          ),
          realtimeTimeRange: Schema.optionalKey(
            RealtimeTimeRangeSchema.annotate({
              description:
                'An open-ended realtime time range, defined by the aggregation start timestamp.',
            }),
          ),
          relativeDateRange: Schema.optionalKey(
            RelativeDateRangeSchema.annotate({
              description:
                'A relative date range, defined by an offset from today and a duration. Interpreted relative to Pacific time zone.',
            }),
          ),
          sellerNetworkIds: Schema.optionalKey(
            Schema.Array(Schema.Number.check(Schema.isInt32())).annotate({
              description:
                'For Authorized Buyers only. The list of IDs of the seller (publisher) networks on which to filter; may be empty. The filters represented by multiple seller network IDs are ORed together (for example, if non-empty, results must match any one of the publisher networks). See [seller-network-ids](https://developers.google.com/authorized-buyers/rtb/downloads/seller-network-ids) file for the set of existing seller network IDs.',
            }),
          ),
          timeSeriesGranularity: Schema.optionalKey(
            Schema.Literals(['TIME_SERIES_GRANULARITY_UNSPECIFIED', 'HOURLY', 'DAILY']).annotate({
              description:
                'The granularity of time intervals if a time series breakdown is preferred; optional.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(FilterSetSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
