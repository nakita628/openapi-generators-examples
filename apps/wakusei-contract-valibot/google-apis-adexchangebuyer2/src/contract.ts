import { oc } from '@orpc/contract'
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
} from './components'

export const contract = {
  getV2beta1AccountsAccountIdClients: oc
    .route({
      method: 'GET',
      path: '/v2beta1/accounts/{accountId}/clients',
      tags: ['accounts'],
      description: 'Lists all the clients for the current sponsor buyer.',
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        accountId: v.string(),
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
        partnerClientId: v.optional(v.string()),
      }),
    )
    .output(ListClientsResponseSchema),
  postV2beta1AccountsAccountIdClients: oc
    .route({
      method: 'POST',
      path: '/v2beta1/accounts/{accountId}/clients',
      tags: ['accounts'],
      description: 'Creates a new client buyer.',
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        accountId: v.string(),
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
    .output(ClientSchema),
  getV2beta1AccountsAccountIdClientsClientAccountId: oc
    .route({
      method: 'GET',
      path: '/v2beta1/accounts/{accountId}/clients/{clientAccountId}',
      tags: ['accounts'],
      description: 'Gets a client buyer with a given client account ID.',
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        accountId: v.string(),
        clientAccountId: v.string(),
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
    .output(ClientSchema),
  putV2beta1AccountsAccountIdClientsClientAccountId: oc
    .route({
      method: 'PUT',
      path: '/v2beta1/accounts/{accountId}/clients/{clientAccountId}',
      tags: ['accounts'],
      description: 'Updates an existing client buyer.',
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        accountId: v.string(),
        clientAccountId: v.string(),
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
    .output(ClientSchema),
  getV2beta1AccountsAccountIdClientsClientAccountIdInvitations: oc
    .route({
      method: 'GET',
      path: '/v2beta1/accounts/{accountId}/clients/{clientAccountId}/invitations',
      tags: ['accounts'],
      description: 'Lists all the client users invitations for a client with a given account ID.',
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        accountId: v.string(),
        clientAccountId: v.string(),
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
    .output(ListClientUserInvitationsResponseSchema),
  postV2beta1AccountsAccountIdClientsClientAccountIdInvitations: oc
    .route({
      method: 'POST',
      path: '/v2beta1/accounts/{accountId}/clients/{clientAccountId}/invitations',
      tags: ['accounts'],
      description:
        'Creates and sends out an email invitation to access an Ad Exchange client buyer account.',
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        accountId: v.string(),
        clientAccountId: v.string(),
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
    .output(ClientUserInvitationSchema),
  getV2beta1AccountsAccountIdClientsClientAccountIdInvitationsInvitationId: oc
    .route({
      method: 'GET',
      path: '/v2beta1/accounts/{accountId}/clients/{clientAccountId}/invitations/{invitationId}',
      tags: ['accounts'],
      description: 'Retrieves an existing client user invitation.',
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        accountId: v.string(),
        clientAccountId: v.string(),
        invitationId: v.string(),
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
    .output(ClientUserInvitationSchema),
  getV2beta1AccountsAccountIdClientsClientAccountIdUsers: oc
    .route({
      method: 'GET',
      path: '/v2beta1/accounts/{accountId}/clients/{clientAccountId}/users',
      tags: ['accounts'],
      description: 'Lists all the known client users for a specified sponsor buyer account ID.',
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        accountId: v.string(),
        clientAccountId: v.string(),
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
    .output(ListClientUsersResponseSchema),
  getV2beta1AccountsAccountIdClientsClientAccountIdUsersUserId: oc
    .route({
      method: 'GET',
      path: '/v2beta1/accounts/{accountId}/clients/{clientAccountId}/users/{userId}',
      tags: ['accounts'],
      description: 'Retrieves an existing client user.',
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        accountId: v.string(),
        clientAccountId: v.string(),
        userId: v.string(),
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
    .output(ClientUserSchema),
  putV2beta1AccountsAccountIdClientsClientAccountIdUsersUserId: oc
    .route({
      method: 'PUT',
      path: '/v2beta1/accounts/{accountId}/clients/{clientAccountId}/users/{userId}',
      tags: ['accounts'],
      description:
        'Updates an existing client user. Only the user status can be changed on update.',
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        accountId: v.string(),
        clientAccountId: v.string(),
        userId: v.string(),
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
    .output(ClientUserSchema),
  getV2beta1AccountsAccountIdCreatives: oc
    .route({
      method: 'GET',
      path: '/v2beta1/accounts/{accountId}/creatives',
      tags: ['accounts'],
      description: 'Lists creatives.',
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        accountId: v.string(),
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
        query: v.optional(v.string()),
      }),
    )
    .output(ListCreativesResponseSchema),
  postV2beta1AccountsAccountIdCreatives: oc
    .route({
      method: 'POST',
      path: '/v2beta1/accounts/{accountId}/creatives',
      tags: ['accounts'],
      description: 'Creates a creative.',
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        accountId: v.string(),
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
        duplicateIdMode: v.optional(v.picklist(['NO_DUPLICATES', 'FORCE_ENABLE_DUPLICATE_IDS'])),
        adChoicesDestinationUrl: v.optional(
          v.pipe(v.string(), v.description('The link to AdChoices destination page.')),
        ),
        adTechnologyProviders: v.optional(AdTechnologyProvidersSchema),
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
        html: v.optional(HtmlContentSchema),
        impressionTrackingUrls: v.optional(
          v.pipe(
            v.array(v.string()),
            v.description('The set of URLs to be called to record an impression.'),
          ),
        ),
        native: v.optional(NativeContentSchema),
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
        video: v.optional(VideoContentSchema),
      }),
    )
    .output(CreativeSchema),
  getV2beta1AccountsAccountIdCreativesCreativeId: oc
    .route({
      method: 'GET',
      path: '/v2beta1/accounts/{accountId}/creatives/{creativeId}',
      tags: ['accounts'],
      description: 'Gets a creative.',
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        accountId: v.string(),
        creativeId: v.string(),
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
    .output(CreativeSchema),
  putV2beta1AccountsAccountIdCreativesCreativeId: oc
    .route({
      method: 'PUT',
      path: '/v2beta1/accounts/{accountId}/creatives/{creativeId}',
      tags: ['accounts'],
      description: 'Updates a creative.',
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        accountId: v.string(),
        creativeId: v.string(),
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
        adChoicesDestinationUrl: v.optional(
          v.pipe(v.string(), v.description('The link to AdChoices destination page.')),
        ),
        adTechnologyProviders: v.optional(AdTechnologyProvidersSchema),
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
        html: v.optional(HtmlContentSchema),
        impressionTrackingUrls: v.optional(
          v.pipe(
            v.array(v.string()),
            v.description('The set of URLs to be called to record an impression.'),
          ),
        ),
        native: v.optional(NativeContentSchema),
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
        video: v.optional(VideoContentSchema),
      }),
    )
    .output(CreativeSchema),
  getV2beta1AccountsAccountIdCreativesCreativeIdDealAssociations: oc
    .route({
      method: 'GET',
      path: '/v2beta1/accounts/{accountId}/creatives/{creativeId}/dealAssociations',
      tags: ['accounts'],
      description: 'List all creative-deal associations.',
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        accountId: v.string(),
        creativeId: v.string(),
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
        query: v.optional(v.string()),
      }),
    )
    .output(ListDealAssociationsResponseSchema),
  postV2beta1AccountsAccountIdCreativesCreativeIdDealAssociationsAdd: oc
    .route({
      method: 'POST',
      path: '/v2beta1/accounts/{accountId}/creatives/{creativeId}/dealAssociations:add',
      tags: ['accounts'],
      description: 'Associate an existing deal with a creative.',
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        accountId: v.string(),
        creativeId: v.string(),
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
        association: v.optional(CreativeDealAssociationSchema),
      }),
    )
    .output(EmptySchema),
  postV2beta1AccountsAccountIdCreativesCreativeIdDealAssociationsRemove: oc
    .route({
      method: 'POST',
      path: '/v2beta1/accounts/{accountId}/creatives/{creativeId}/dealAssociations:remove',
      tags: ['accounts'],
      description: 'Remove the association between a deal and a creative.',
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        accountId: v.string(),
        creativeId: v.string(),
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
        association: v.optional(CreativeDealAssociationSchema),
      }),
    )
    .output(EmptySchema),
  postV2beta1AccountsAccountIdCreativesCreativeIdStopWatching: oc
    .route({
      method: 'POST',
      path: '/v2beta1/accounts/{accountId}/creatives/{creativeId}:stopWatching',
      tags: ['accounts'],
      description:
        'Stops watching a creative. Will stop push notifications being sent to the topics when the creative changes status.',
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        accountId: v.string(),
        creativeId: v.string(),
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
  postV2beta1AccountsAccountIdCreativesCreativeIdWatch: oc
    .route({
      method: 'POST',
      path: '/v2beta1/accounts/{accountId}/creatives/{creativeId}:watch',
      tags: ['accounts'],
      description:
        'Watches a creative. Will result in push notifications being sent to the topic when the creative changes status.',
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        accountId: v.string(),
        creativeId: v.string(),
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
    .output(EmptySchema),
  getV2beta1AccountsAccountIdFinalizedProposals: oc
    .route({
      method: 'GET',
      path: '/v2beta1/accounts/{accountId}/finalizedProposals',
      tags: ['accounts'],
      description:
        'List finalized proposals, regardless if a proposal is being renegotiated. A filter expression (PQL query) may be specified to filter the results. The notes will not be returned.',
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        accountId: v.string(),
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
        filterSyntax: v.optional(v.picklist(['FILTER_SYNTAX_UNSPECIFIED', 'PQL', 'LIST_FILTER'])),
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
    .output(ListProposalsResponseSchema),
  postV2beta1AccountsAccountIdFinalizedProposalsProposalIdPause: oc
    .route({
      method: 'POST',
      path: '/v2beta1/accounts/{accountId}/finalizedProposals/{proposalId}:pause',
      tags: ['accounts'],
      description:
        'Update given deals to pause serving. This method will set the `DealServingMetadata.DealPauseStatus.has_buyer_paused` bit to true for all listed deals in the request. Currently, this method only applies to PG and PD deals. For PA deals, call accounts.proposals.pause endpoint. It is a no-op to pause already-paused deals. It is an error to call PauseProposalDeals for deals which are not part of the proposal of proposal_id or which are not finalized or renegotiating.',
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        accountId: v.string(),
        proposalId: v.string(),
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
    .output(ProposalSchema),
  postV2beta1AccountsAccountIdFinalizedProposalsProposalIdResume: oc
    .route({
      method: 'POST',
      path: '/v2beta1/accounts/{accountId}/finalizedProposals/{proposalId}:resume',
      tags: ['accounts'],
      description:
        'Update given deals to resume serving. This method will set the `DealServingMetadata.DealPauseStatus.has_buyer_paused` bit to false for all listed deals in the request. Currently, this method only applies to PG and PD deals. For PA deals, call accounts.proposals.resume endpoint. It is a no-op to resume running deals or deals paused by the other party. It is an error to call ResumeProposalDeals for deals which are not part of the proposal of proposal_id or which are not finalized or renegotiating.',
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        accountId: v.string(),
        proposalId: v.string(),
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
    .output(ProposalSchema),
  getV2beta1AccountsAccountIdProducts: oc
    .route({
      method: 'GET',
      path: '/v2beta1/accounts/{accountId}/products',
      tags: ['accounts'],
      description:
        'List all products visible to the buyer (optionally filtered by the specified PQL query).',
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        accountId: v.string(),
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
    .output(ListProductsResponseSchema),
  getV2beta1AccountsAccountIdProductsProductId: oc
    .route({
      method: 'GET',
      path: '/v2beta1/accounts/{accountId}/products/{productId}',
      tags: ['accounts'],
      description: 'Gets the requested product by ID.',
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        accountId: v.string(),
        productId: v.string(),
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
    .output(ProductSchema),
  getV2beta1AccountsAccountIdProposals: oc
    .route({
      method: 'GET',
      path: '/v2beta1/accounts/{accountId}/proposals',
      tags: ['accounts'],
      description:
        "List proposals. A filter expression (PQL query) may be specified to filter the results. To retrieve all finalized proposals, regardless if a proposal is being renegotiated, see the FinalizedProposals resource. Note that Bidder/ChildSeat relationships differ from the usual behavior. A Bidder account can only see its child seats' proposals by specifying the ChildSeat's accountId in the request path.",
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        accountId: v.string(),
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
        filterSyntax: v.optional(v.picklist(['FILTER_SYNTAX_UNSPECIFIED', 'PQL', 'LIST_FILTER'])),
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
    .output(ListProposalsResponseSchema),
  postV2beta1AccountsAccountIdProposals: oc
    .route({
      method: 'POST',
      path: '/v2beta1/accounts/{accountId}/proposals',
      tags: ['accounts'],
      description:
        'Create the given proposal. Each created proposal and any deals it contains are assigned a unique ID by the server.',
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        accountId: v.string(),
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
        billedBuyer: v.optional(BuyerSchema),
        buyer: v.optional(BuyerSchema),
        buyerContacts: v.optional(
          v.pipe(
            v.array(ContactInformationSchema),
            v.description('Contact information for the buyer.'),
          ),
        ),
        buyerPrivateData: v.optional(PrivateDataSchema),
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
        seller: v.optional(SellerSchema),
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
    .output(ProposalSchema),
  getV2beta1AccountsAccountIdProposalsProposalId: oc
    .route({
      method: 'GET',
      path: '/v2beta1/accounts/{accountId}/proposals/{proposalId}',
      tags: ['accounts'],
      description: 'Gets a proposal given its ID. The proposal is returned at its head revision.',
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        accountId: v.string(),
        proposalId: v.string(),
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
    .output(ProposalSchema),
  putV2beta1AccountsAccountIdProposalsProposalId: oc
    .route({
      method: 'PUT',
      path: '/v2beta1/accounts/{accountId}/proposals/{proposalId}',
      tags: ['accounts'],
      description:
        'Update the given proposal at the client known revision number. If the server revision has advanced since the passed-in `proposal.proposal_revision`, an `ABORTED` error message will be returned. Only the buyer-modifiable fields of the proposal will be updated. Note that the deals in the proposal will be updated to match the passed-in copy. If a passed-in deal does not have a `deal_id`, the server will assign a new unique ID and create the deal. If passed-in deal has a `deal_id`, it will be updated to match the passed-in copy. Any existing deals not present in the passed-in proposal will be deleted. It is an error to pass in a deal with a `deal_id` not present at head.',
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        accountId: v.string(),
        proposalId: v.string(),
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
        billedBuyer: v.optional(BuyerSchema),
        buyer: v.optional(BuyerSchema),
        buyerContacts: v.optional(
          v.pipe(
            v.array(ContactInformationSchema),
            v.description('Contact information for the buyer.'),
          ),
        ),
        buyerPrivateData: v.optional(PrivateDataSchema),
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
        seller: v.optional(SellerSchema),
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
    .output(ProposalSchema),
  postV2beta1AccountsAccountIdProposalsProposalIdAccept: oc
    .route({
      method: 'POST',
      path: '/v2beta1/accounts/{accountId}/proposals/{proposalId}:accept',
      tags: ['accounts'],
      description:
        "Mark the proposal as accepted at the given revision number. If the number does not match the server's revision number an `ABORTED` error message will be returned. This call updates the proposal_state from `PROPOSED` to `BUYER_ACCEPTED`, or from `SELLER_ACCEPTED` to `FINALIZED`. Upon calling this endpoint, the buyer implicitly agrees to the terms and conditions optionally set within the proposal by the publisher.",
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        accountId: v.string(),
        proposalId: v.string(),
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
        proposalRevision: v.optional(
          v.pipe(
            v.string(),
            v.description('The last known client revision number of the proposal.'),
          ),
        ),
      }),
    )
    .output(ProposalSchema),
  postV2beta1AccountsAccountIdProposalsProposalIdAddNote: oc
    .route({
      method: 'POST',
      path: '/v2beta1/accounts/{accountId}/proposals/{proposalId}:addNote',
      tags: ['accounts'],
      description:
        'Create a new note and attach it to the proposal. The note is assigned a unique ID by the server. The proposal revision number will not increase when associated with a new note.',
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        accountId: v.string(),
        proposalId: v.string(),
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
        note: v.optional(NoteSchema),
      }),
    )
    .output(NoteSchema),
  postV2beta1AccountsAccountIdProposalsProposalIdCancelNegotiation: oc
    .route({
      method: 'POST',
      path: '/v2beta1/accounts/{accountId}/proposals/{proposalId}:cancelNegotiation',
      tags: ['accounts'],
      description:
        'Cancel an ongoing negotiation on a proposal. This does not cancel or end serving for the deals if the proposal has been finalized, but only cancels a negotiation unilaterally.',
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        accountId: v.string(),
        proposalId: v.string(),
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
    .output(ProposalSchema),
  postV2beta1AccountsAccountIdProposalsProposalIdCompleteSetup: oc
    .route({
      method: 'POST',
      path: '/v2beta1/accounts/{accountId}/proposals/{proposalId}:completeSetup',
      tags: ['accounts'],
      description:
        'You can opt-in to manually update proposals to indicate that setup is complete. By default, proposal setup is automatically completed after their deals are finalized. Contact your Technical Account Manager to opt in. Buyers can call this method when the proposal has been finalized, and all the required creatives have been uploaded using the Creatives API. This call updates the `is_setup_completed` field on the deals in the proposal, and notifies the seller. The server then advances the revision number of the most recent proposal. To mark an individual deal as ready to serve, call `buyers.finalizedDeals.setReadyToServe` in the Marketplace API.',
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        accountId: v.string(),
        proposalId: v.string(),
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
    .output(ProposalSchema),
  postV2beta1AccountsAccountIdProposalsProposalIdPause: oc
    .route({
      method: 'POST',
      path: '/v2beta1/accounts/{accountId}/proposals/{proposalId}:pause',
      tags: ['accounts'],
      description:
        'Update the given proposal to pause serving. This method will set the `DealServingMetadata.DealPauseStatus.has_buyer_paused` bit to true for all deals in the proposal. It is a no-op to pause an already-paused proposal. It is an error to call PauseProposal for a proposal that is not finalized or renegotiating.',
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        accountId: v.string(),
        proposalId: v.string(),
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
    .output(ProposalSchema),
  postV2beta1AccountsAccountIdProposalsProposalIdResume: oc
    .route({
      method: 'POST',
      path: '/v2beta1/accounts/{accountId}/proposals/{proposalId}:resume',
      tags: ['accounts'],
      description:
        'Update the given proposal to resume serving. This method will set the `DealServingMetadata.DealPauseStatus.has_buyer_paused` bit to false for all deals in the proposal. Note that if the `has_seller_paused` bit is also set, serving will not resume until the seller also resumes. It is a no-op to resume an already-running proposal. It is an error to call ResumeProposal for a proposal that is not finalized or renegotiating.',
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        accountId: v.string(),
        proposalId: v.string(),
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
    .output(ProposalSchema),
  getV2beta1AccountsAccountIdPublisherProfiles: oc
    .route({
      method: 'GET',
      path: '/v2beta1/accounts/{accountId}/publisherProfiles',
      tags: ['accounts'],
      description: 'List all publisher profiles visible to the buyer',
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        accountId: v.string(),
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
    .output(ListPublisherProfilesResponseSchema),
  getV2beta1AccountsAccountIdPublisherProfilesPublisherProfileId: oc
    .route({
      method: 'GET',
      path: '/v2beta1/accounts/{accountId}/publisherProfiles/{publisherProfileId}',
      tags: ['accounts'],
      description: 'Gets the requested publisher profile by id.',
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        accountId: v.string(),
        publisherProfileId: v.string(),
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
    .output(PublisherProfileSchema),
  getV2beta1FilterSetNameBidMetrics: oc
    .route({
      method: 'GET',
      path: '/v2beta1/{filterSetName}/bidMetrics',
      tags: ['bidders'],
      description: 'Lists all metrics that are measured in terms of number of bids.',
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        filterSetName: v.string(),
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
    .output(ListBidMetricsResponseSchema),
  getV2beta1FilterSetNameBidResponseErrors: oc
    .route({
      method: 'GET',
      path: '/v2beta1/{filterSetName}/bidResponseErrors',
      tags: ['bidders'],
      description:
        'List all errors that occurred in bid responses, with the number of bid responses affected for each reason.',
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        filterSetName: v.string(),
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
    .output(ListBidResponseErrorsResponseSchema),
  getV2beta1FilterSetNameBidResponsesWithoutBids: oc
    .route({
      method: 'GET',
      path: '/v2beta1/{filterSetName}/bidResponsesWithoutBids',
      tags: ['bidders'],
      description:
        'List all reasons for which bid responses were considered to have no applicable bids, with the number of bid responses affected for each reason.',
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        filterSetName: v.string(),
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
    .output(ListBidResponsesWithoutBidsResponseSchema),
  getV2beta1FilterSetNameFilteredBidRequests: oc
    .route({
      method: 'GET',
      path: '/v2beta1/{filterSetName}/filteredBidRequests',
      tags: ['bidders'],
      description:
        'List all reasons that caused a bid request not to be sent for an impression, with the number of bid requests not sent for each reason.',
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        filterSetName: v.string(),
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
    .output(ListFilteredBidRequestsResponseSchema),
  getV2beta1FilterSetNameFilteredBids: oc
    .route({
      method: 'GET',
      path: '/v2beta1/{filterSetName}/filteredBids',
      tags: ['bidders'],
      description:
        'List all reasons for which bids were filtered, with the number of bids filtered for each reason.',
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        filterSetName: v.string(),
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
    .output(ListFilteredBidsResponseSchema),
  getV2beta1FilterSetNameFilteredBidsCreativeStatusIdCreatives: oc
    .route({
      method: 'GET',
      path: '/v2beta1/{filterSetName}/filteredBids/{creativeStatusId}/creatives',
      tags: ['bidders'],
      description:
        'List all creatives associated with a specific reason for which bids were filtered, with the number of bids filtered for each creative.',
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        filterSetName: v.string(),
        creativeStatusId: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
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
    .output(ListCreativeStatusBreakdownByCreativeResponseSchema),
  getV2beta1FilterSetNameFilteredBidsCreativeStatusIdDetails: oc
    .route({
      method: 'GET',
      path: '/v2beta1/{filterSetName}/filteredBids/{creativeStatusId}/details',
      tags: ['bidders'],
      description:
        'List all details associated with a specific reason for which bids were filtered, with the number of bids filtered for each detail.',
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        filterSetName: v.string(),
        creativeStatusId: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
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
    .output(ListCreativeStatusBreakdownByDetailResponseSchema),
  getV2beta1FilterSetNameImpressionMetrics: oc
    .route({
      method: 'GET',
      path: '/v2beta1/{filterSetName}/impressionMetrics',
      tags: ['bidders'],
      description: 'Lists all metrics that are measured in terms of number of impressions.',
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        filterSetName: v.string(),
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
    .output(ListImpressionMetricsResponseSchema),
  getV2beta1FilterSetNameLosingBids: oc
    .route({
      method: 'GET',
      path: '/v2beta1/{filterSetName}/losingBids',
      tags: ['bidders'],
      description:
        'List all reasons for which bids lost in the auction, with the number of bids that lost for each reason.',
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        filterSetName: v.string(),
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
    .output(ListLosingBidsResponseSchema),
  getV2beta1FilterSetNameNonBillableWinningBids: oc
    .route({
      method: 'GET',
      path: '/v2beta1/{filterSetName}/nonBillableWinningBids',
      tags: ['bidders'],
      description:
        'List all reasons for which winning bids were not billable, with the number of bids not billed for each reason.',
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        filterSetName: v.string(),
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
    .output(ListNonBillableWinningBidsResponseSchema),
  getV2beta1Name: oc
    .route({
      method: 'GET',
      path: '/v2beta1/{name}',
      tags: ['bidders'],
      description: 'Retrieves the requested filter set for the account with the given account ID.',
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
    .output(FilterSetSchema),
  deleteV2beta1Name: oc
    .route({
      method: 'DELETE',
      path: '/v2beta1/{name}',
      tags: ['bidders'],
      description: 'Deletes the requested filter set from the account with the given account ID.',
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
  getV2beta1OwnerNameFilterSets: oc
    .route({
      method: 'GET',
      path: '/v2beta1/{ownerName}/filterSets',
      tags: ['bidders'],
      description: 'Lists all filter sets for the account with the given account ID.',
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        ownerName: v.string(),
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
    .output(ListFilterSetsResponseSchema),
  postV2beta1OwnerNameFilterSets: oc
    .route({
      method: 'POST',
      path: '/v2beta1/{ownerName}/filterSets',
      tags: ['bidders'],
      description: 'Creates the specified filter set for the account with the given account ID.',
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        ownerName: v.string(),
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
        isTransient: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        absoluteDateRange: v.optional(AbsoluteDateRangeSchema),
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
        realtimeTimeRange: v.optional(RealtimeTimeRangeSchema),
        relativeDateRange: v.optional(RelativeDateRangeSchema),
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
    .output(FilterSetSchema),
}
