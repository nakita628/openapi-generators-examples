import { os } from '@orpc/server'
import { type } from 'arktype'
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

export const getV2beta1AccountsAccountIdClients = os
  .route({
    method: 'GET',
    path: '/v2beta1/accounts/{accountId}/clients',
    tags: ['accounts'],
    description: 'Lists all the clients for the current sponsor buyer.',
    successDescription: 'Successful response',
  })
  .input(
    type({
      accountId: type('string'),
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
      'pageSize?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'pageToken?': type('string'),
      'partnerClientId?': type('string'),
    }),
  )
  .output(ListClientsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV2beta1AccountsAccountIdClients = os
  .route({
    method: 'POST',
    path: '/v2beta1/accounts/{accountId}/clients',
    tags: ['accounts'],
    description: 'Creates a new client buyer.',
    successDescription: 'Successful response',
  })
  .input(
    type({
      accountId: type('string'),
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
      'clientAccountId?': type('string').describe(
        'The globally-unique numerical ID of the client. The value of this field is ignored in create and update operations.',
      ),
      'clientName?': type('string').describe(
        'Name used to represent this client to publishers. You may have multiple clients that map to the same entity, but for each client the combination of `clientName` and entity must be unique. You can specify this field as empty. Maximum length of 255 characters is allowed.',
      ),
      'entityId?': type('string').describe(
        'Numerical identifier of the client entity. The entity can be an advertiser, a brand, or an agency. This identifier is unique among all the entities with the same type. The value of this field is ignored if the entity type is not provided. A list of all known advertisers with their identifiers is available in the [advertisers.txt](https://storage.googleapis.com/adx-rtb-dictionaries/advertisers.txt) file. A list of all known brands with their identifiers is available in the [brands.txt](https://storage.googleapis.com/adx-rtb-dictionaries/brands.txt) file. A list of all known agencies with their identifiers is available in the [agencies.txt](https://storage.googleapis.com/adx-rtb-dictionaries/agencies.txt) file.',
      ),
      'entityName?': type('string').describe(
        'The name of the entity. This field is automatically fetched based on the type and ID. The value of this field is ignored in create and update operations.',
      ),
      'entityType?': type(
        "'ENTITY_TYPE_UNSPECIFIED' | 'ADVERTISER' | 'BRAND' | 'AGENCY' | 'ENTITY_TYPE_UNCLASSIFIED'",
      ).describe(
        'An optional field for specifying the type of the client entity: `ADVERTISER`, `BRAND`, or `AGENCY`.',
      ),
      'partnerClientId?': type('string').describe(
        'Optional arbitrary unique identifier of this client buyer from the standpoint of its Ad Exchange sponsor buyer. This field can be used to associate a client buyer with the identifier in the namespace of its sponsor buyer, lookup client buyers by that identifier and verify whether an Ad Exchange counterpart of a given client buyer already exists. If present, must be unique among all the client buyers for its Ad Exchange sponsor buyer.',
      ),
      'role?': type(
        "'CLIENT_ROLE_UNSPECIFIED' | 'CLIENT_DEAL_VIEWER' | 'CLIENT_DEAL_NEGOTIATOR' | 'CLIENT_DEAL_APPROVER'",
      ).describe(
        'The role which is assigned to the client buyer. Each role implies a set of permissions granted to the client. Must be one of `CLIENT_DEAL_VIEWER`, `CLIENT_DEAL_NEGOTIATOR` or `CLIENT_DEAL_APPROVER`.',
      ),
      'status?': type("'CLIENT_STATUS_UNSPECIFIED' | 'DISABLED' | 'ACTIVE'").describe(
        'The status of the client buyer.',
      ),
      'visibleToSeller?': type('boolean').describe(
        'Whether the client buyer will be visible to sellers.',
      ),
    }),
  )
  .output(ClientSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV2beta1AccountsAccountIdClientsClientAccountId = os
  .route({
    method: 'GET',
    path: '/v2beta1/accounts/{accountId}/clients/{clientAccountId}',
    tags: ['accounts'],
    description: 'Gets a client buyer with a given client account ID.',
    successDescription: 'Successful response',
  })
  .input(
    type({
      accountId: type('string'),
      clientAccountId: type('string'),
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
  .output(ClientSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putV2beta1AccountsAccountIdClientsClientAccountId = os
  .route({
    method: 'PUT',
    path: '/v2beta1/accounts/{accountId}/clients/{clientAccountId}',
    tags: ['accounts'],
    description: 'Updates an existing client buyer.',
    successDescription: 'Successful response',
  })
  .input(
    type({
      accountId: type('string'),
      clientAccountId: type('string'),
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
      'clientName?': type('string').describe(
        'Name used to represent this client to publishers. You may have multiple clients that map to the same entity, but for each client the combination of `clientName` and entity must be unique. You can specify this field as empty. Maximum length of 255 characters is allowed.',
      ),
      'entityId?': type('string').describe(
        'Numerical identifier of the client entity. The entity can be an advertiser, a brand, or an agency. This identifier is unique among all the entities with the same type. The value of this field is ignored if the entity type is not provided. A list of all known advertisers with their identifiers is available in the [advertisers.txt](https://storage.googleapis.com/adx-rtb-dictionaries/advertisers.txt) file. A list of all known brands with their identifiers is available in the [brands.txt](https://storage.googleapis.com/adx-rtb-dictionaries/brands.txt) file. A list of all known agencies with their identifiers is available in the [agencies.txt](https://storage.googleapis.com/adx-rtb-dictionaries/agencies.txt) file.',
      ),
      'entityName?': type('string').describe(
        'The name of the entity. This field is automatically fetched based on the type and ID. The value of this field is ignored in create and update operations.',
      ),
      'entityType?': type(
        "'ENTITY_TYPE_UNSPECIFIED' | 'ADVERTISER' | 'BRAND' | 'AGENCY' | 'ENTITY_TYPE_UNCLASSIFIED'",
      ).describe(
        'An optional field for specifying the type of the client entity: `ADVERTISER`, `BRAND`, or `AGENCY`.',
      ),
      'partnerClientId?': type('string').describe(
        'Optional arbitrary unique identifier of this client buyer from the standpoint of its Ad Exchange sponsor buyer. This field can be used to associate a client buyer with the identifier in the namespace of its sponsor buyer, lookup client buyers by that identifier and verify whether an Ad Exchange counterpart of a given client buyer already exists. If present, must be unique among all the client buyers for its Ad Exchange sponsor buyer.',
      ),
      'role?': type(
        "'CLIENT_ROLE_UNSPECIFIED' | 'CLIENT_DEAL_VIEWER' | 'CLIENT_DEAL_NEGOTIATOR' | 'CLIENT_DEAL_APPROVER'",
      ).describe(
        'The role which is assigned to the client buyer. Each role implies a set of permissions granted to the client. Must be one of `CLIENT_DEAL_VIEWER`, `CLIENT_DEAL_NEGOTIATOR` or `CLIENT_DEAL_APPROVER`.',
      ),
      'status?': type("'CLIENT_STATUS_UNSPECIFIED' | 'DISABLED' | 'ACTIVE'").describe(
        'The status of the client buyer.',
      ),
      'visibleToSeller?': type('boolean').describe(
        'Whether the client buyer will be visible to sellers.',
      ),
    }),
  )
  .output(ClientSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV2beta1AccountsAccountIdClientsClientAccountIdInvitations = os
  .route({
    method: 'GET',
    path: '/v2beta1/accounts/{accountId}/clients/{clientAccountId}/invitations',
    tags: ['accounts'],
    description: 'Lists all the client users invitations for a client with a given account ID.',
    successDescription: 'Successful response',
  })
  .input(
    type({
      accountId: type('string'),
      clientAccountId: type('string'),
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
      'pageSize?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'pageToken?': type('string'),
    }),
  )
  .output(ListClientUserInvitationsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV2beta1AccountsAccountIdClientsClientAccountIdInvitations = os
  .route({
    method: 'POST',
    path: '/v2beta1/accounts/{accountId}/clients/{clientAccountId}/invitations',
    tags: ['accounts'],
    description:
      'Creates and sends out an email invitation to access an Ad Exchange client buyer account.',
    successDescription: 'Successful response',
  })
  .input(
    type({
      accountId: type('string'),
      clientAccountId: type('string'),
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
      'email?': type('string').describe(
        'The email address to which the invitation is sent. Email addresses should be unique among all client users under each sponsor buyer.',
      ),
      'invitationId?': type('string').describe(
        'The unique numerical ID of the invitation that is sent to the user. The value of this field is ignored in create operations.',
      ),
    }),
  )
  .output(ClientUserInvitationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV2beta1AccountsAccountIdClientsClientAccountIdInvitationsInvitationId = os
  .route({
    method: 'GET',
    path: '/v2beta1/accounts/{accountId}/clients/{clientAccountId}/invitations/{invitationId}',
    tags: ['accounts'],
    description: 'Retrieves an existing client user invitation.',
    successDescription: 'Successful response',
  })
  .input(
    type({
      accountId: type('string'),
      clientAccountId: type('string'),
      invitationId: type('string'),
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
  .output(ClientUserInvitationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV2beta1AccountsAccountIdClientsClientAccountIdUsers = os
  .route({
    method: 'GET',
    path: '/v2beta1/accounts/{accountId}/clients/{clientAccountId}/users',
    tags: ['accounts'],
    description: 'Lists all the known client users for a specified sponsor buyer account ID.',
    successDescription: 'Successful response',
  })
  .input(
    type({
      accountId: type('string'),
      clientAccountId: type('string'),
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
      'pageSize?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'pageToken?': type('string'),
    }),
  )
  .output(ListClientUsersResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV2beta1AccountsAccountIdClientsClientAccountIdUsersUserId = os
  .route({
    method: 'GET',
    path: '/v2beta1/accounts/{accountId}/clients/{clientAccountId}/users/{userId}',
    tags: ['accounts'],
    description: 'Retrieves an existing client user.',
    successDescription: 'Successful response',
  })
  .input(
    type({
      accountId: type('string'),
      clientAccountId: type('string'),
      userId: type('string'),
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
  .output(ClientUserSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putV2beta1AccountsAccountIdClientsClientAccountIdUsersUserId = os
  .route({
    method: 'PUT',
    path: '/v2beta1/accounts/{accountId}/clients/{clientAccountId}/users/{userId}',
    tags: ['accounts'],
    description: 'Updates an existing client user. Only the user status can be changed on update.',
    successDescription: 'Successful response',
  })
  .input(
    type({
      accountId: type('string'),
      clientAccountId: type('string'),
      userId: type('string'),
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
      'email?': type('string').describe(
        "User's email address. The value of this field is ignored in an update operation.",
      ),
      'status?': type("'USER_STATUS_UNSPECIFIED' | 'PENDING' | 'ACTIVE' | 'DISABLED'").describe(
        'The status of the client user.',
      ),
    }),
  )
  .output(ClientUserSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV2beta1AccountsAccountIdCreatives = os
  .route({
    method: 'GET',
    path: '/v2beta1/accounts/{accountId}/creatives',
    tags: ['accounts'],
    description: 'Lists creatives.',
    successDescription: 'Successful response',
  })
  .input(
    type({
      accountId: type('string'),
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
      'pageSize?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'pageToken?': type('string'),
      'query?': type('string'),
    }),
  )
  .output(ListCreativesResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV2beta1AccountsAccountIdCreatives = os
  .route({
    method: 'POST',
    path: '/v2beta1/accounts/{accountId}/creatives',
    tags: ['accounts'],
    description: 'Creates a creative.',
    successDescription: 'Successful response',
  })
  .input(
    type({
      accountId: type('string'),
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
      'duplicateIdMode?': type("'NO_DUPLICATES' | 'FORCE_ENABLE_DUPLICATE_IDS'"),
      'adChoicesDestinationUrl?': type('string').describe(
        'The link to AdChoices destination page.',
      ),
      'adTechnologyProviders?': AdTechnologyProvidersSchema,
      'advertiserName?': type('string').describe(
        'The name of the company being advertised in the creative.',
      ),
      'agencyId?': type('string').describe('The agency ID for this creative.'),
      'apiUpdateTime?': type('string').describe(
        'Output only. The last update timestamp of the creative through the API.',
      ),
      'attributes?': type(
        type.enumerated(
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
        ),
      )
        .array()
        .describe(
          'All attributes for the ads that may be shown from this creative. Can be used to filter the response of the creatives.list method.',
        ),
      'clickThroughUrls?': type('string[]').describe(
        'The set of destination URLs for the creative.',
      ),
      'corrections?': type(CorrectionSchema)
        .array()
        .describe('Output only. Shows any corrections that were applied to this creative.'),
      'creativeId?': type('string').describe(
        'The buyer-defined creative ID of this creative. Can be used to filter the response of the creatives.list method.',
      ),
      'dealsStatus?': type(
        "'STATUS_UNSPECIFIED' | 'NOT_CHECKED' | 'CONDITIONALLY_APPROVED' | 'APPROVED' | 'DISAPPROVED' | 'PENDING_REVIEW' | 'STATUS_TYPE_UNSPECIFIED'",
      ).describe(
        "Output only. The top-level deals status of this creative. If disapproved, an entry for 'auctionType=DIRECT_DEALS' (or 'ALL') in serving_restrictions will also exist. Note that this may be nuanced with other contextual restrictions, in which case, it may be preferable to read from serving_restrictions directly. Can be used to filter the response of the creatives.list method.",
      ),
      'declaredClickThroughUrls?': type('string[]').describe(
        'The set of declared destination URLs for the creative.',
      ),
      'detectedAdvertiserIds?': type('string[]').describe(
        'Output only. Detected advertiser IDs, if any.',
      ),
      'detectedDomains?': type('string[]').describe(
        'Output only. The detected domains for this creative.',
      ),
      'detectedLanguages?': type('string[]').describe(
        'Output only. The detected languages for this creative. The order is arbitrary. The codes are 2 or 5 characters and are documented at https://developers.google.com/adwords/api/docs/appendix/languagecodes.',
      ),
      'detectedProductCategories?': type(
        'number.integer >= -2147483648 & number.integer <= 2147483647',
      )
        .array()
        .describe(
          'Output only. Detected product categories, if any. See the ad-product-categories.txt file in the technical documentation for a list of IDs.',
        ),
      'detectedSensitiveCategories?': type(
        'number.integer >= -2147483648 & number.integer <= 2147483647',
      )
        .array()
        .describe(
          'Output only. Detected sensitive categories, if any. See the ad-sensitive-categories.txt file in the technical documentation for a list of IDs. You should use these IDs along with the excluded-sensitive-category field in the bid request to filter your bids.',
        ),
      'html?': HtmlContentSchema,
      'impressionTrackingUrls?': type('string[]').describe(
        'The set of URLs to be called to record an impression.',
      ),
      'native?': NativeContentSchema,
      'openAuctionStatus?': type(
        "'STATUS_UNSPECIFIED' | 'NOT_CHECKED' | 'CONDITIONALLY_APPROVED' | 'APPROVED' | 'DISAPPROVED' | 'PENDING_REVIEW' | 'STATUS_TYPE_UNSPECIFIED'",
      ).describe(
        "Output only. The top-level open auction status of this creative. If disapproved, an entry for 'auctionType = OPEN_AUCTION' (or 'ALL') in serving_restrictions will also exist. Note that this may be nuanced with other contextual restrictions, in which case, it may be preferable to read from serving_restrictions directly. Can be used to filter the response of the creatives.list method.",
      ),
      'restrictedCategories?': type("'NO_RESTRICTED_CATEGORIES' | 'ALCOHOL'")
        .array()
        .describe('All restricted categories for the ads that may be shown from this creative.'),
      'servingRestrictions?': type(ServingRestrictionSchema)
        .array()
        .describe(
          'Output only. The granular status of this ad in specific contexts. A context here relates to where something ultimately serves (for example, a physical location, a platform, an HTTPS versus HTTP request, or the type of auction).',
        ),
      'vendorIds?': type('number.integer >= -2147483648 & number.integer <= 2147483647')
        .array()
        .describe(
          'All vendor IDs for the ads that may be shown from this creative. See https://storage.googleapis.com/adx-rtb-dictionaries/vendors.txt for possible values.',
        ),
      'version?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
        'Output only. The version of this creative.',
      ),
      'video?': VideoContentSchema,
    }),
  )
  .output(CreativeSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV2beta1AccountsAccountIdCreativesCreativeId = os
  .route({
    method: 'GET',
    path: '/v2beta1/accounts/{accountId}/creatives/{creativeId}',
    tags: ['accounts'],
    description: 'Gets a creative.',
    successDescription: 'Successful response',
  })
  .input(
    type({
      accountId: type('string'),
      creativeId: type('string'),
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
  .output(CreativeSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putV2beta1AccountsAccountIdCreativesCreativeId = os
  .route({
    method: 'PUT',
    path: '/v2beta1/accounts/{accountId}/creatives/{creativeId}',
    tags: ['accounts'],
    description: 'Updates a creative.',
    successDescription: 'Successful response',
  })
  .input(
    type({
      accountId: type('string'),
      creativeId: type('string'),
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
      'adChoicesDestinationUrl?': type('string').describe(
        'The link to AdChoices destination page.',
      ),
      'adTechnologyProviders?': AdTechnologyProvidersSchema,
      'advertiserName?': type('string').describe(
        'The name of the company being advertised in the creative.',
      ),
      'agencyId?': type('string').describe('The agency ID for this creative.'),
      'apiUpdateTime?': type('string').describe(
        'Output only. The last update timestamp of the creative through the API.',
      ),
      'attributes?': type(
        type.enumerated(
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
        ),
      )
        .array()
        .describe(
          'All attributes for the ads that may be shown from this creative. Can be used to filter the response of the creatives.list method.',
        ),
      'clickThroughUrls?': type('string[]').describe(
        'The set of destination URLs for the creative.',
      ),
      'corrections?': type(CorrectionSchema)
        .array()
        .describe('Output only. Shows any corrections that were applied to this creative.'),
      'dealsStatus?': type(
        "'STATUS_UNSPECIFIED' | 'NOT_CHECKED' | 'CONDITIONALLY_APPROVED' | 'APPROVED' | 'DISAPPROVED' | 'PENDING_REVIEW' | 'STATUS_TYPE_UNSPECIFIED'",
      ).describe(
        "Output only. The top-level deals status of this creative. If disapproved, an entry for 'auctionType=DIRECT_DEALS' (or 'ALL') in serving_restrictions will also exist. Note that this may be nuanced with other contextual restrictions, in which case, it may be preferable to read from serving_restrictions directly. Can be used to filter the response of the creatives.list method.",
      ),
      'declaredClickThroughUrls?': type('string[]').describe(
        'The set of declared destination URLs for the creative.',
      ),
      'detectedAdvertiserIds?': type('string[]').describe(
        'Output only. Detected advertiser IDs, if any.',
      ),
      'detectedDomains?': type('string[]').describe(
        'Output only. The detected domains for this creative.',
      ),
      'detectedLanguages?': type('string[]').describe(
        'Output only. The detected languages for this creative. The order is arbitrary. The codes are 2 or 5 characters and are documented at https://developers.google.com/adwords/api/docs/appendix/languagecodes.',
      ),
      'detectedProductCategories?': type(
        'number.integer >= -2147483648 & number.integer <= 2147483647',
      )
        .array()
        .describe(
          'Output only. Detected product categories, if any. See the ad-product-categories.txt file in the technical documentation for a list of IDs.',
        ),
      'detectedSensitiveCategories?': type(
        'number.integer >= -2147483648 & number.integer <= 2147483647',
      )
        .array()
        .describe(
          'Output only. Detected sensitive categories, if any. See the ad-sensitive-categories.txt file in the technical documentation for a list of IDs. You should use these IDs along with the excluded-sensitive-category field in the bid request to filter your bids.',
        ),
      'html?': HtmlContentSchema,
      'impressionTrackingUrls?': type('string[]').describe(
        'The set of URLs to be called to record an impression.',
      ),
      'native?': NativeContentSchema,
      'openAuctionStatus?': type(
        "'STATUS_UNSPECIFIED' | 'NOT_CHECKED' | 'CONDITIONALLY_APPROVED' | 'APPROVED' | 'DISAPPROVED' | 'PENDING_REVIEW' | 'STATUS_TYPE_UNSPECIFIED'",
      ).describe(
        "Output only. The top-level open auction status of this creative. If disapproved, an entry for 'auctionType = OPEN_AUCTION' (or 'ALL') in serving_restrictions will also exist. Note that this may be nuanced with other contextual restrictions, in which case, it may be preferable to read from serving_restrictions directly. Can be used to filter the response of the creatives.list method.",
      ),
      'restrictedCategories?': type("'NO_RESTRICTED_CATEGORIES' | 'ALCOHOL'")
        .array()
        .describe('All restricted categories for the ads that may be shown from this creative.'),
      'servingRestrictions?': type(ServingRestrictionSchema)
        .array()
        .describe(
          'Output only. The granular status of this ad in specific contexts. A context here relates to where something ultimately serves (for example, a physical location, a platform, an HTTPS versus HTTP request, or the type of auction).',
        ),
      'vendorIds?': type('number.integer >= -2147483648 & number.integer <= 2147483647')
        .array()
        .describe(
          'All vendor IDs for the ads that may be shown from this creative. See https://storage.googleapis.com/adx-rtb-dictionaries/vendors.txt for possible values.',
        ),
      'version?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
        'Output only. The version of this creative.',
      ),
      'video?': VideoContentSchema,
    }),
  )
  .output(CreativeSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV2beta1AccountsAccountIdCreativesCreativeIdDealAssociations = os
  .route({
    method: 'GET',
    path: '/v2beta1/accounts/{accountId}/creatives/{creativeId}/dealAssociations',
    tags: ['accounts'],
    description: 'List all creative-deal associations.',
    successDescription: 'Successful response',
  })
  .input(
    type({
      accountId: type('string'),
      creativeId: type('string'),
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
      'pageSize?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'pageToken?': type('string'),
      'query?': type('string'),
    }),
  )
  .output(ListDealAssociationsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV2beta1AccountsAccountIdCreativesCreativeIdDealAssociationsAdd = os
  .route({
    method: 'POST',
    path: '/v2beta1/accounts/{accountId}/creatives/{creativeId}/dealAssociations:add',
    tags: ['accounts'],
    description: 'Associate an existing deal with a creative.',
    successDescription: 'Successful response',
  })
  .input(
    type({
      accountId: type('string'),
      creativeId: type('string'),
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
      'association?': CreativeDealAssociationSchema,
    }),
  )
  .output(EmptySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV2beta1AccountsAccountIdCreativesCreativeIdDealAssociationsRemove = os
  .route({
    method: 'POST',
    path: '/v2beta1/accounts/{accountId}/creatives/{creativeId}/dealAssociations:remove',
    tags: ['accounts'],
    description: 'Remove the association between a deal and a creative.',
    successDescription: 'Successful response',
  })
  .input(
    type({
      accountId: type('string'),
      creativeId: type('string'),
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
      'association?': CreativeDealAssociationSchema,
    }),
  )
  .output(EmptySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV2beta1AccountsAccountIdCreativesCreativeIdStopWatching = os
  .route({
    method: 'POST',
    path: '/v2beta1/accounts/{accountId}/creatives/{creativeId}:stopWatching',
    tags: ['accounts'],
    description:
      'Stops watching a creative. Will stop push notifications being sent to the topics when the creative changes status.',
    successDescription: 'Successful response',
  })
  .input(
    type({
      accountId: type('string'),
      creativeId: type('string'),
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

export const postV2beta1AccountsAccountIdCreativesCreativeIdWatch = os
  .route({
    method: 'POST',
    path: '/v2beta1/accounts/{accountId}/creatives/{creativeId}:watch',
    tags: ['accounts'],
    description:
      'Watches a creative. Will result in push notifications being sent to the topic when the creative changes status.',
    successDescription: 'Successful response',
  })
  .input(
    type({
      accountId: type('string'),
      creativeId: type('string'),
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
      'topic?': type('string').describe(
        'The Pub/Sub topic to publish notifications to. This topic must already exist and must give permission to ad-exchange-buyside-reports@google.com to write to the topic. This should be the full resource name in "projects/{project_id}/topics/{topic_id}" format.',
      ),
    }),
  )
  .output(EmptySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV2beta1AccountsAccountIdFinalizedProposals = os
  .route({
    method: 'GET',
    path: '/v2beta1/accounts/{accountId}/finalizedProposals',
    tags: ['accounts'],
    description:
      'List finalized proposals, regardless if a proposal is being renegotiated. A filter expression (PQL query) may be specified to filter the results. The notes will not be returned.',
    successDescription: 'Successful response',
  })
  .input(
    type({
      accountId: type('string'),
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
      'filterSyntax?': type("'FILTER_SYNTAX_UNSPECIFIED' | 'PQL' | 'LIST_FILTER'"),
      'pageSize?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'pageToken?': type('string'),
    }),
  )
  .output(ListProposalsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV2beta1AccountsAccountIdFinalizedProposalsProposalIdPause = os
  .route({
    method: 'POST',
    path: '/v2beta1/accounts/{accountId}/finalizedProposals/{proposalId}:pause',
    tags: ['accounts'],
    description:
      'Update given deals to pause serving. This method will set the `DealServingMetadata.DealPauseStatus.has_buyer_paused` bit to true for all listed deals in the request. Currently, this method only applies to PG and PD deals. For PA deals, call accounts.proposals.pause endpoint. It is a no-op to pause already-paused deals. It is an error to call PauseProposalDeals for deals which are not part of the proposal of proposal_id or which are not finalized or renegotiating.',
    successDescription: 'Successful response',
  })
  .input(
    type({
      accountId: type('string'),
      proposalId: type('string'),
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
      'externalDealIds?': type('string[]').describe(
        "The external_deal_id's of the deals to be paused. If empty, all the deals in the proposal will be paused.",
      ),
      'reason?': type('string').describe(
        "The reason why the deals are being paused. This human readable message will be displayed in the seller's UI. (Max length: 1000 unicode code units.)",
      ),
    }),
  )
  .output(ProposalSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV2beta1AccountsAccountIdFinalizedProposalsProposalIdResume = os
  .route({
    method: 'POST',
    path: '/v2beta1/accounts/{accountId}/finalizedProposals/{proposalId}:resume',
    tags: ['accounts'],
    description:
      'Update given deals to resume serving. This method will set the `DealServingMetadata.DealPauseStatus.has_buyer_paused` bit to false for all listed deals in the request. Currently, this method only applies to PG and PD deals. For PA deals, call accounts.proposals.resume endpoint. It is a no-op to resume running deals or deals paused by the other party. It is an error to call ResumeProposalDeals for deals which are not part of the proposal of proposal_id or which are not finalized or renegotiating.',
    successDescription: 'Successful response',
  })
  .input(
    type({
      accountId: type('string'),
      proposalId: type('string'),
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
      'externalDealIds?': type('string[]').describe(
        "The external_deal_id's of the deals to resume. If empty, all the deals in the proposal will be resumed.",
      ),
    }),
  )
  .output(ProposalSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV2beta1AccountsAccountIdProducts = os
  .route({
    method: 'GET',
    path: '/v2beta1/accounts/{accountId}/products',
    tags: ['accounts'],
    description:
      'List all products visible to the buyer (optionally filtered by the specified PQL query).',
    successDescription: 'Successful response',
  })
  .input(
    type({
      accountId: type('string'),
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
  .output(ListProductsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV2beta1AccountsAccountIdProductsProductId = os
  .route({
    method: 'GET',
    path: '/v2beta1/accounts/{accountId}/products/{productId}',
    tags: ['accounts'],
    description: 'Gets the requested product by ID.',
    successDescription: 'Successful response',
  })
  .input(
    type({
      accountId: type('string'),
      productId: type('string'),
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
  .output(ProductSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV2beta1AccountsAccountIdProposals = os
  .route({
    method: 'GET',
    path: '/v2beta1/accounts/{accountId}/proposals',
    tags: ['accounts'],
    description:
      "List proposals. A filter expression (PQL query) may be specified to filter the results. To retrieve all finalized proposals, regardless if a proposal is being renegotiated, see the FinalizedProposals resource. Note that Bidder/ChildSeat relationships differ from the usual behavior. A Bidder account can only see its child seats' proposals by specifying the ChildSeat's accountId in the request path.",
    successDescription: 'Successful response',
  })
  .input(
    type({
      accountId: type('string'),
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
      'filterSyntax?': type("'FILTER_SYNTAX_UNSPECIFIED' | 'PQL' | 'LIST_FILTER'"),
      'pageSize?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'pageToken?': type('string'),
    }),
  )
  .output(ListProposalsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV2beta1AccountsAccountIdProposals = os
  .route({
    method: 'POST',
    path: '/v2beta1/accounts/{accountId}/proposals',
    tags: ['accounts'],
    description:
      'Create the given proposal. Each created proposal and any deals it contains are assigned a unique ID by the server.',
    successDescription: 'Successful response',
  })
  .input(
    type({
      accountId: type('string'),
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
      'billedBuyer?': BuyerSchema,
      'buyer?': BuyerSchema,
      'buyerContacts?': type(ContactInformationSchema)
        .array()
        .describe('Contact information for the buyer.'),
      'buyerPrivateData?': PrivateDataSchema,
      'deals?': type(DealSchema)
        .array()
        .describe(
          'The deals associated with this proposal. For Private Auction proposals (whose deals have NonGuaranteedAuctionTerms), there will only be one deal.',
        ),
      'displayName?': type('string').describe('The name for the proposal.'),
      'isRenegotiating?': type('boolean').describe(
        'Output only. True if the proposal is being renegotiated.',
      ),
      'isSetupComplete?': type('boolean').describe(
        'Output only. True, if the buyside inventory setup is complete for this proposal.',
      ),
      'lastUpdaterOrCommentorRole?': type(
        "'BUYER_SELLER_ROLE_UNSPECIFIED' | 'BUYER' | 'SELLER'",
      ).describe(
        'Output only. The role of the last user that either updated the proposal or left a comment.',
      ),
      'notes?': type(NoteSchema)
        .array()
        .describe('Output only. The notes associated with this proposal.'),
      'originatorRole?': type("'BUYER_SELLER_ROLE_UNSPECIFIED' | 'BUYER' | 'SELLER'").describe(
        'Output only. Indicates whether the buyer/seller created the proposal.',
      ),
      'privateAuctionId?': type('string').describe(
        'Output only. Private auction ID if this proposal is a private auction proposal.',
      ),
      'proposalId?': type('string').describe('Output only. The unique ID of the proposal.'),
      'proposalRevision?': type('string').describe(
        'Output only. The revision number for the proposal. Each update to the proposal or the deal causes the proposal revision number to auto-increment. The buyer keeps track of the last revision number they know of and pass it in when making an update. If the head revision number on the server has since incremented, then an ABORTED error is returned during the update operation to let the buyer know that a subsequent update was made.',
      ),
      'proposalState?': type(
        "'PROPOSAL_STATE_UNSPECIFIED' | 'PROPOSED' | 'BUYER_ACCEPTED' | 'SELLER_ACCEPTED' | 'CANCELED' | 'FINALIZED'",
      ).describe('Output only. The current state of the proposal.'),
      'seller?': SellerSchema,
      'sellerContacts?': type(ContactInformationSchema)
        .array()
        .describe('Output only. Contact information for the seller.'),
      'termsAndConditions?': type('string').describe(
        'Output only. The terms and conditions set by the publisher for this proposal.',
      ),
      'updateTime?': type('string').describe(
        'Output only. The time when the proposal was last revised.',
      ),
    }),
  )
  .output(ProposalSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV2beta1AccountsAccountIdProposalsProposalId = os
  .route({
    method: 'GET',
    path: '/v2beta1/accounts/{accountId}/proposals/{proposalId}',
    tags: ['accounts'],
    description: 'Gets a proposal given its ID. The proposal is returned at its head revision.',
    successDescription: 'Successful response',
  })
  .input(
    type({
      accountId: type('string'),
      proposalId: type('string'),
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
  .output(ProposalSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putV2beta1AccountsAccountIdProposalsProposalId = os
  .route({
    method: 'PUT',
    path: '/v2beta1/accounts/{accountId}/proposals/{proposalId}',
    tags: ['accounts'],
    description:
      'Update the given proposal at the client known revision number. If the server revision has advanced since the passed-in `proposal.proposal_revision`, an `ABORTED` error message will be returned. Only the buyer-modifiable fields of the proposal will be updated. Note that the deals in the proposal will be updated to match the passed-in copy. If a passed-in deal does not have a `deal_id`, the server will assign a new unique ID and create the deal. If passed-in deal has a `deal_id`, it will be updated to match the passed-in copy. Any existing deals not present in the passed-in proposal will be deleted. It is an error to pass in a deal with a `deal_id` not present at head.',
    successDescription: 'Successful response',
  })
  .input(
    type({
      accountId: type('string'),
      proposalId: type('string'),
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
      'billedBuyer?': BuyerSchema,
      'buyer?': BuyerSchema,
      'buyerContacts?': type(ContactInformationSchema)
        .array()
        .describe('Contact information for the buyer.'),
      'buyerPrivateData?': PrivateDataSchema,
      'deals?': type(DealSchema)
        .array()
        .describe(
          'The deals associated with this proposal. For Private Auction proposals (whose deals have NonGuaranteedAuctionTerms), there will only be one deal.',
        ),
      'displayName?': type('string').describe('The name for the proposal.'),
      'isRenegotiating?': type('boolean').describe(
        'Output only. True if the proposal is being renegotiated.',
      ),
      'isSetupComplete?': type('boolean').describe(
        'Output only. True, if the buyside inventory setup is complete for this proposal.',
      ),
      'lastUpdaterOrCommentorRole?': type(
        "'BUYER_SELLER_ROLE_UNSPECIFIED' | 'BUYER' | 'SELLER'",
      ).describe(
        'Output only. The role of the last user that either updated the proposal or left a comment.',
      ),
      'notes?': type(NoteSchema)
        .array()
        .describe('Output only. The notes associated with this proposal.'),
      'originatorRole?': type("'BUYER_SELLER_ROLE_UNSPECIFIED' | 'BUYER' | 'SELLER'").describe(
        'Output only. Indicates whether the buyer/seller created the proposal.',
      ),
      'privateAuctionId?': type('string').describe(
        'Output only. Private auction ID if this proposal is a private auction proposal.',
      ),
      'proposalRevision?': type('string').describe(
        'Output only. The revision number for the proposal. Each update to the proposal or the deal causes the proposal revision number to auto-increment. The buyer keeps track of the last revision number they know of and pass it in when making an update. If the head revision number on the server has since incremented, then an ABORTED error is returned during the update operation to let the buyer know that a subsequent update was made.',
      ),
      'proposalState?': type(
        "'PROPOSAL_STATE_UNSPECIFIED' | 'PROPOSED' | 'BUYER_ACCEPTED' | 'SELLER_ACCEPTED' | 'CANCELED' | 'FINALIZED'",
      ).describe('Output only. The current state of the proposal.'),
      'seller?': SellerSchema,
      'sellerContacts?': type(ContactInformationSchema)
        .array()
        .describe('Output only. Contact information for the seller.'),
      'termsAndConditions?': type('string').describe(
        'Output only. The terms and conditions set by the publisher for this proposal.',
      ),
      'updateTime?': type('string').describe(
        'Output only. The time when the proposal was last revised.',
      ),
    }),
  )
  .output(ProposalSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV2beta1AccountsAccountIdProposalsProposalIdAccept = os
  .route({
    method: 'POST',
    path: '/v2beta1/accounts/{accountId}/proposals/{proposalId}:accept',
    tags: ['accounts'],
    description:
      "Mark the proposal as accepted at the given revision number. If the number does not match the server's revision number an `ABORTED` error message will be returned. This call updates the proposal_state from `PROPOSED` to `BUYER_ACCEPTED`, or from `SELLER_ACCEPTED` to `FINALIZED`. Upon calling this endpoint, the buyer implicitly agrees to the terms and conditions optionally set within the proposal by the publisher.",
    successDescription: 'Successful response',
  })
  .input(
    type({
      accountId: type('string'),
      proposalId: type('string'),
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
      'proposalRevision?': type('string').describe(
        'The last known client revision number of the proposal.',
      ),
    }),
  )
  .output(ProposalSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV2beta1AccountsAccountIdProposalsProposalIdAddNote = os
  .route({
    method: 'POST',
    path: '/v2beta1/accounts/{accountId}/proposals/{proposalId}:addNote',
    tags: ['accounts'],
    description:
      'Create a new note and attach it to the proposal. The note is assigned a unique ID by the server. The proposal revision number will not increase when associated with a new note.',
    successDescription: 'Successful response',
  })
  .input(
    type({
      accountId: type('string'),
      proposalId: type('string'),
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
      'note?': NoteSchema,
    }),
  )
  .output(NoteSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV2beta1AccountsAccountIdProposalsProposalIdCancelNegotiation = os
  .route({
    method: 'POST',
    path: '/v2beta1/accounts/{accountId}/proposals/{proposalId}:cancelNegotiation',
    tags: ['accounts'],
    description:
      'Cancel an ongoing negotiation on a proposal. This does not cancel or end serving for the deals if the proposal has been finalized, but only cancels a negotiation unilaterally.',
    successDescription: 'Successful response',
  })
  .input(
    type({
      accountId: type('string'),
      proposalId: type('string'),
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
  .output(ProposalSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV2beta1AccountsAccountIdProposalsProposalIdCompleteSetup = os
  .route({
    method: 'POST',
    path: '/v2beta1/accounts/{accountId}/proposals/{proposalId}:completeSetup',
    tags: ['accounts'],
    description:
      'You can opt-in to manually update proposals to indicate that setup is complete. By default, proposal setup is automatically completed after their deals are finalized. Contact your Technical Account Manager to opt in. Buyers can call this method when the proposal has been finalized, and all the required creatives have been uploaded using the Creatives API. This call updates the `is_setup_completed` field on the deals in the proposal, and notifies the seller. The server then advances the revision number of the most recent proposal. To mark an individual deal as ready to serve, call `buyers.finalizedDeals.setReadyToServe` in the Marketplace API.',
    successDescription: 'Successful response',
  })
  .input(
    type({
      accountId: type('string'),
      proposalId: type('string'),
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
  .output(ProposalSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV2beta1AccountsAccountIdProposalsProposalIdPause = os
  .route({
    method: 'POST',
    path: '/v2beta1/accounts/{accountId}/proposals/{proposalId}:pause',
    tags: ['accounts'],
    description:
      'Update the given proposal to pause serving. This method will set the `DealServingMetadata.DealPauseStatus.has_buyer_paused` bit to true for all deals in the proposal. It is a no-op to pause an already-paused proposal. It is an error to call PauseProposal for a proposal that is not finalized or renegotiating.',
    successDescription: 'Successful response',
  })
  .input(
    type({
      accountId: type('string'),
      proposalId: type('string'),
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
      'reason?': type('string').describe(
        "The reason why the proposal is being paused. This human readable message will be displayed in the seller's UI. (Max length: 1000 unicode code units.)",
      ),
    }),
  )
  .output(ProposalSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV2beta1AccountsAccountIdProposalsProposalIdResume = os
  .route({
    method: 'POST',
    path: '/v2beta1/accounts/{accountId}/proposals/{proposalId}:resume',
    tags: ['accounts'],
    description:
      'Update the given proposal to resume serving. This method will set the `DealServingMetadata.DealPauseStatus.has_buyer_paused` bit to false for all deals in the proposal. Note that if the `has_seller_paused` bit is also set, serving will not resume until the seller also resumes. It is a no-op to resume an already-running proposal. It is an error to call ResumeProposal for a proposal that is not finalized or renegotiating.',
    successDescription: 'Successful response',
  })
  .input(
    type({
      accountId: type('string'),
      proposalId: type('string'),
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
  .output(ProposalSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV2beta1AccountsAccountIdPublisherProfiles = os
  .route({
    method: 'GET',
    path: '/v2beta1/accounts/{accountId}/publisherProfiles',
    tags: ['accounts'],
    description: 'List all publisher profiles visible to the buyer',
    successDescription: 'Successful response',
  })
  .input(
    type({
      accountId: type('string'),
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
      'pageSize?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'pageToken?': type('string'),
    }),
  )
  .output(ListPublisherProfilesResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV2beta1AccountsAccountIdPublisherProfilesPublisherProfileId = os
  .route({
    method: 'GET',
    path: '/v2beta1/accounts/{accountId}/publisherProfiles/{publisherProfileId}',
    tags: ['accounts'],
    description: 'Gets the requested publisher profile by id.',
    successDescription: 'Successful response',
  })
  .input(
    type({
      accountId: type('string'),
      publisherProfileId: type('string'),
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
  .output(PublisherProfileSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV2beta1FilterSetNameBidMetrics = os
  .route({
    method: 'GET',
    path: '/v2beta1/{filterSetName}/bidMetrics',
    tags: ['bidders'],
    description: 'Lists all metrics that are measured in terms of number of bids.',
    successDescription: 'Successful response',
  })
  .input(
    type({
      filterSetName: type('string'),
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
      'pageSize?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'pageToken?': type('string'),
    }),
  )
  .output(ListBidMetricsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV2beta1FilterSetNameBidResponseErrors = os
  .route({
    method: 'GET',
    path: '/v2beta1/{filterSetName}/bidResponseErrors',
    tags: ['bidders'],
    description:
      'List all errors that occurred in bid responses, with the number of bid responses affected for each reason.',
    successDescription: 'Successful response',
  })
  .input(
    type({
      filterSetName: type('string'),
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
      'pageSize?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'pageToken?': type('string'),
    }),
  )
  .output(ListBidResponseErrorsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV2beta1FilterSetNameBidResponsesWithoutBids = os
  .route({
    method: 'GET',
    path: '/v2beta1/{filterSetName}/bidResponsesWithoutBids',
    tags: ['bidders'],
    description:
      'List all reasons for which bid responses were considered to have no applicable bids, with the number of bid responses affected for each reason.',
    successDescription: 'Successful response',
  })
  .input(
    type({
      filterSetName: type('string'),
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
      'pageSize?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'pageToken?': type('string'),
    }),
  )
  .output(ListBidResponsesWithoutBidsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV2beta1FilterSetNameFilteredBidRequests = os
  .route({
    method: 'GET',
    path: '/v2beta1/{filterSetName}/filteredBidRequests',
    tags: ['bidders'],
    description:
      'List all reasons that caused a bid request not to be sent for an impression, with the number of bid requests not sent for each reason.',
    successDescription: 'Successful response',
  })
  .input(
    type({
      filterSetName: type('string'),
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
      'pageSize?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'pageToken?': type('string'),
    }),
  )
  .output(ListFilteredBidRequestsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV2beta1FilterSetNameFilteredBids = os
  .route({
    method: 'GET',
    path: '/v2beta1/{filterSetName}/filteredBids',
    tags: ['bidders'],
    description:
      'List all reasons for which bids were filtered, with the number of bids filtered for each reason.',
    successDescription: 'Successful response',
  })
  .input(
    type({
      filterSetName: type('string'),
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
      'pageSize?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'pageToken?': type('string'),
    }),
  )
  .output(ListFilteredBidsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV2beta1FilterSetNameFilteredBidsCreativeStatusIdCreatives = os
  .route({
    method: 'GET',
    path: '/v2beta1/{filterSetName}/filteredBids/{creativeStatusId}/creatives',
    tags: ['bidders'],
    description:
      'List all creatives associated with a specific reason for which bids were filtered, with the number of bids filtered for each creative.',
    successDescription: 'Successful response',
  })
  .input(
    type({
      filterSetName: type('string'),
      creativeStatusId: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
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
      'pageSize?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'pageToken?': type('string'),
    }),
  )
  .output(ListCreativeStatusBreakdownByCreativeResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV2beta1FilterSetNameFilteredBidsCreativeStatusIdDetails = os
  .route({
    method: 'GET',
    path: '/v2beta1/{filterSetName}/filteredBids/{creativeStatusId}/details',
    tags: ['bidders'],
    description:
      'List all details associated with a specific reason for which bids were filtered, with the number of bids filtered for each detail.',
    successDescription: 'Successful response',
  })
  .input(
    type({
      filterSetName: type('string'),
      creativeStatusId: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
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
      'pageSize?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'pageToken?': type('string'),
    }),
  )
  .output(ListCreativeStatusBreakdownByDetailResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV2beta1FilterSetNameImpressionMetrics = os
  .route({
    method: 'GET',
    path: '/v2beta1/{filterSetName}/impressionMetrics',
    tags: ['bidders'],
    description: 'Lists all metrics that are measured in terms of number of impressions.',
    successDescription: 'Successful response',
  })
  .input(
    type({
      filterSetName: type('string'),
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
      'pageSize?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'pageToken?': type('string'),
    }),
  )
  .output(ListImpressionMetricsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV2beta1FilterSetNameLosingBids = os
  .route({
    method: 'GET',
    path: '/v2beta1/{filterSetName}/losingBids',
    tags: ['bidders'],
    description:
      'List all reasons for which bids lost in the auction, with the number of bids that lost for each reason.',
    successDescription: 'Successful response',
  })
  .input(
    type({
      filterSetName: type('string'),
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
      'pageSize?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'pageToken?': type('string'),
    }),
  )
  .output(ListLosingBidsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV2beta1FilterSetNameNonBillableWinningBids = os
  .route({
    method: 'GET',
    path: '/v2beta1/{filterSetName}/nonBillableWinningBids',
    tags: ['bidders'],
    description:
      'List all reasons for which winning bids were not billable, with the number of bids not billed for each reason.',
    successDescription: 'Successful response',
  })
  .input(
    type({
      filterSetName: type('string'),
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
      'pageSize?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'pageToken?': type('string'),
    }),
  )
  .output(ListNonBillableWinningBidsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV2beta1Name = os
  .route({
    method: 'GET',
    path: '/v2beta1/{name}',
    tags: ['bidders'],
    description: 'Retrieves the requested filter set for the account with the given account ID.',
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
  .output(FilterSetSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteV2beta1Name = os
  .route({
    method: 'DELETE',
    path: '/v2beta1/{name}',
    tags: ['bidders'],
    description: 'Deletes the requested filter set from the account with the given account ID.',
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

export const getV2beta1OwnerNameFilterSets = os
  .route({
    method: 'GET',
    path: '/v2beta1/{ownerName}/filterSets',
    tags: ['bidders'],
    description: 'Lists all filter sets for the account with the given account ID.',
    successDescription: 'Successful response',
  })
  .input(
    type({
      ownerName: type('string'),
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
      'pageSize?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'pageToken?': type('string'),
    }),
  )
  .output(ListFilterSetsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV2beta1OwnerNameFilterSets = os
  .route({
    method: 'POST',
    path: '/v2beta1/{ownerName}/filterSets',
    tags: ['bidders'],
    description: 'Creates the specified filter set for the account with the given account ID.',
    successDescription: 'Successful response',
  })
  .input(
    type({
      ownerName: type('string'),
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
      'isTransient?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'absoluteDateRange?': AbsoluteDateRangeSchema,
      'breakdownDimensions?': type("'BREAKDOWN_DIMENSION_UNSPECIFIED' | 'PUBLISHER_IDENTIFIER'")
        .array()
        .describe(
          'The set of dimensions along which to break down the response; may be empty. If multiple dimensions are requested, the breakdown is along the Cartesian product of the requested dimensions.',
        ),
      'creativeId?': type('string').describe(
        'The ID of the creative on which to filter; optional. This field may be set only for a filter set that accesses account-level troubleshooting data, for example, one whose name matches the `bidders/*/accounts/*/filterSets/*` pattern.',
      ),
      'dealId?': type('string').describe(
        'The ID of the deal on which to filter; optional. This field may be set only for a filter set that accesses account-level troubleshooting data, for example, one whose name matches the `bidders/*/accounts/*/filterSets/*` pattern.',
      ),
      'environment?': type("'ENVIRONMENT_UNSPECIFIED' | 'WEB' | 'APP'").describe(
        'The environment on which to filter; optional.',
      ),
      'format?': type(
        "'FORMAT_UNSPECIFIED' | 'NATIVE_DISPLAY' | 'NATIVE_VIDEO' | 'NON_NATIVE_DISPLAY' | 'NON_NATIVE_VIDEO'",
      ).describe('Creative format bidded on or allowed to bid on, can be empty.'),
      'formats?': type(
        "'FORMAT_UNSPECIFIED' | 'NATIVE_DISPLAY' | 'NATIVE_VIDEO' | 'NON_NATIVE_DISPLAY' | 'NON_NATIVE_VIDEO'",
      )
        .array()
        .describe(
          'Creative formats bidded on or allowed to bid on, can be empty. Although this field is a list, it can only be populated with a single item. A HTTP 400 bad request error will be returned in the response if you specify multiple items.',
        ),
      'name?': type('string').describe(
        'A user-defined name of the filter set. Filter set names must be unique globally and match one of the patterns: - `bidders/*/filterSets/*` (for accessing bidder-level troubleshooting data) - `bidders/*/accounts/*/filterSets/*` (for accessing account-level troubleshooting data) This field is required in create operations.',
      ),
      'platforms?': type("'PLATFORM_UNSPECIFIED' | 'DESKTOP' | 'TABLET' | 'MOBILE'")
        .array()
        .describe(
          'The list of platforms on which to filter; may be empty. The filters represented by multiple platforms are ORed together (for example, if non-empty, results must match any one of the platforms).',
        ),
      'publisherIdentifiers?': type('string[]').describe(
        'For Open Bidding partners only. The list of publisher identifiers on which to filter; may be empty. The filters represented by multiple publisher identifiers are ORed together.',
      ),
      'realtimeTimeRange?': RealtimeTimeRangeSchema,
      'relativeDateRange?': RelativeDateRangeSchema,
      'sellerNetworkIds?': type('number.integer >= -2147483648 & number.integer <= 2147483647')
        .array()
        .describe(
          'For Authorized Buyers only. The list of IDs of the seller (publisher) networks on which to filter; may be empty. The filters represented by multiple seller network IDs are ORed together (for example, if non-empty, results must match any one of the publisher networks). See [seller-network-ids](https://developers.google.com/authorized-buyers/rtb/downloads/seller-network-ids) file for the set of existing seller network IDs.',
        ),
      'timeSeriesGranularity?': type(
        "'TIME_SERIES_GRANULARITY_UNSPECIFIED' | 'HOURLY' | 'DAILY'",
      ).describe(
        'The granularity of time intervals if a time series breakdown is preferred; optional.',
      ),
    }),
  )
  .output(FilterSetSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
