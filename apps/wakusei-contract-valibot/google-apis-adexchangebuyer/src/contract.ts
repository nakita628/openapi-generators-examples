import { oc } from '@orpc/contract'
import * as v from 'valibot'
import {
  AccountSchema,
  AccountsListSchema,
  AddOrderDealsResponseSchema,
  AddOrderNotesResponseSchema,
  BillingInfoListSchema,
  BillingInfoSchema,
  BudgetSchema,
  BuyerSchema,
  ContactInformationSchema,
  CreateOrdersResponseSchema,
  CreativeDealIdsSchema,
  CreativeSchema,
  CreativesListSchema,
  DeleteOrderDealsResponseSchema,
  EditAllOrderDealsResponseSchema,
  GetOffersResponseSchema,
  GetOrderDealsResponseSchema,
  GetOrderNotesResponseSchema,
  GetOrdersResponseSchema,
  GetPublisherProfilesByAccountIdResponseSchema,
  MarketplaceDealSchema,
  MarketplaceLabelSchema,
  MarketplaceNoteSchema,
  PerformanceReportListSchema,
  PretargetingConfigListSchema,
  PretargetingConfigSchema,
  PrivateDataSchema,
  ProductSchema,
  ProposalSchema,
  SellerSchema,
} from './components'

export const contract = {
  getAccounts: oc
    .route({
      method: 'GET',
      path: '/accounts',
      tags: ['accounts'],
      description: "Retrieves the authenticated user's list of accounts.",
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        alt: v.optional(v.literal('json')),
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
        userIp: v.optional(v.string()),
      }),
    )
    .output(AccountsListSchema),
  getAccountsId: oc
    .route({
      method: 'GET',
      path: '/accounts/{id}',
      tags: ['accounts'],
      description: 'Gets one account by ID.',
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        alt: v.optional(v.literal('json')),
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
        userIp: v.optional(v.string()),
      }),
    )
    .output(AccountSchema),
  putAccountsId: oc
    .route({
      method: 'PUT',
      path: '/accounts/{id}',
      tags: ['accounts'],
      description: 'Updates an existing account.',
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        alt: v.optional(v.literal('json')),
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
        userIp: v.optional(v.string()),
        confirmUnsafeAccountChange: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        applyPretargetingToNonGuaranteedDeals: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'When this is false, bid requests that include a deal ID for a private auction or preferred deal are always sent to your bidder. When true, all active pretargeting configs will be applied to private auctions and preferred deals. Programmatic Guaranteed deals (when enabled) are always sent to your bidder.',
            ),
          ),
        ),
        bidderLocation: v.optional(
          v.pipe(
            v.array(
              v.partial(
                v.object({
                  bidProtocol: v.pipe(
                    v.string(),
                    v.description(
                      'The protocol that the bidder endpoint is using. OpenRTB protocols with prefix PROTOCOL_OPENRTB_PROTOBUF use proto buffer, otherwise use JSON.  Allowed values:  \n- PROTOCOL_ADX \n- PROTOCOL_OPENRTB_2_2 \n- PROTOCOL_OPENRTB_2_3 \n- PROTOCOL_OPENRTB_2_4 \n- PROTOCOL_OPENRTB_2_5 \n- PROTOCOL_OPENRTB_PROTOBUF_2_3 \n- PROTOCOL_OPENRTB_PROTOBUF_2_4 \n- PROTOCOL_OPENRTB_PROTOBUF_2_5',
                    ),
                  ),
                  maximumQps: v.pipe(
                    v.pipe(
                      v.number(),
                      v.integer(),
                      v.minValue(-2147483648),
                      v.maxValue(2147483647),
                    ),
                    v.description('The maximum queries per second the Ad Exchange will send.'),
                  ),
                  region: v.pipe(
                    v.string(),
                    v.description(
                      'The geographical region the Ad Exchange should send requests from. Only used by some quota systems, but always setting the value is recommended. Allowed values:  \n- ASIA \n- EUROPE \n- US_EAST \n- US_WEST',
                    ),
                  ),
                  url: v.pipe(
                    v.string(),
                    v.description('The URL to which the Ad Exchange will send bid requests.'),
                  ),
                }),
              ),
            ),
            v.description('Your bidder locations that have distinct URLs.'),
          ),
        ),
        cookieMatchingNid: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The nid parameter value used in cookie match requests. Please contact your technical account manager if you need to change this.',
            ),
          ),
        ),
        cookieMatchingUrl: v.optional(
          v.pipe(v.string(), v.description('The base URL used in cookie match requests.')),
        ),
        kind: v.optional(
          v.pipe(
            v.optional(v.string(), 'adexchangebuyer#account'),
            v.description('Resource type.'),
          ),
        ),
        maximumActiveCreatives: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            v.description(
              'The maximum number of active creatives that an account can have, where a creative is active if it was inserted or bid with in the last 30 days. Please contact your technical account manager if you need to change this.',
            ),
          ),
        ),
        maximumTotalQps: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            v.description(
              'The sum of all bidderLocation.maximumQps values cannot exceed this. Please contact your technical account manager if you need to change this.',
            ),
          ),
        ),
        numberActiveCreatives: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            v.description(
              'The number of creatives that this account inserted or bid with in the last 30 days.',
            ),
          ),
        ),
      }),
    )
    .output(AccountSchema),
  patchAccountsId: oc
    .route({
      method: 'PATCH',
      path: '/accounts/{id}',
      tags: ['accounts'],
      description: 'Updates an existing account. This method supports patch semantics.',
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        alt: v.optional(v.literal('json')),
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
        userIp: v.optional(v.string()),
        confirmUnsafeAccountChange: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        applyPretargetingToNonGuaranteedDeals: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'When this is false, bid requests that include a deal ID for a private auction or preferred deal are always sent to your bidder. When true, all active pretargeting configs will be applied to private auctions and preferred deals. Programmatic Guaranteed deals (when enabled) are always sent to your bidder.',
            ),
          ),
        ),
        bidderLocation: v.optional(
          v.pipe(
            v.array(
              v.partial(
                v.object({
                  bidProtocol: v.pipe(
                    v.string(),
                    v.description(
                      'The protocol that the bidder endpoint is using. OpenRTB protocols with prefix PROTOCOL_OPENRTB_PROTOBUF use proto buffer, otherwise use JSON.  Allowed values:  \n- PROTOCOL_ADX \n- PROTOCOL_OPENRTB_2_2 \n- PROTOCOL_OPENRTB_2_3 \n- PROTOCOL_OPENRTB_2_4 \n- PROTOCOL_OPENRTB_2_5 \n- PROTOCOL_OPENRTB_PROTOBUF_2_3 \n- PROTOCOL_OPENRTB_PROTOBUF_2_4 \n- PROTOCOL_OPENRTB_PROTOBUF_2_5',
                    ),
                  ),
                  maximumQps: v.pipe(
                    v.pipe(
                      v.number(),
                      v.integer(),
                      v.minValue(-2147483648),
                      v.maxValue(2147483647),
                    ),
                    v.description('The maximum queries per second the Ad Exchange will send.'),
                  ),
                  region: v.pipe(
                    v.string(),
                    v.description(
                      'The geographical region the Ad Exchange should send requests from. Only used by some quota systems, but always setting the value is recommended. Allowed values:  \n- ASIA \n- EUROPE \n- US_EAST \n- US_WEST',
                    ),
                  ),
                  url: v.pipe(
                    v.string(),
                    v.description('The URL to which the Ad Exchange will send bid requests.'),
                  ),
                }),
              ),
            ),
            v.description('Your bidder locations that have distinct URLs.'),
          ),
        ),
        cookieMatchingNid: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The nid parameter value used in cookie match requests. Please contact your technical account manager if you need to change this.',
            ),
          ),
        ),
        cookieMatchingUrl: v.optional(
          v.pipe(v.string(), v.description('The base URL used in cookie match requests.')),
        ),
        kind: v.optional(
          v.pipe(
            v.optional(v.string(), 'adexchangebuyer#account'),
            v.description('Resource type.'),
          ),
        ),
        maximumActiveCreatives: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            v.description(
              'The maximum number of active creatives that an account can have, where a creative is active if it was inserted or bid with in the last 30 days. Please contact your technical account manager if you need to change this.',
            ),
          ),
        ),
        maximumTotalQps: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            v.description(
              'The sum of all bidderLocation.maximumQps values cannot exceed this. Please contact your technical account manager if you need to change this.',
            ),
          ),
        ),
        numberActiveCreatives: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            v.description(
              'The number of creatives that this account inserted or bid with in the last 30 days.',
            ),
          ),
        ),
      }),
    )
    .output(AccountSchema),
  getBillinginfo: oc
    .route({
      method: 'GET',
      path: '/billinginfo',
      tags: ['billingInfo'],
      description:
        'Retrieves a list of billing information for all accounts of the authenticated user.',
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        alt: v.optional(v.literal('json')),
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
        userIp: v.optional(v.string()),
      }),
    )
    .output(BillingInfoListSchema),
  getBillinginfoAccountId: oc
    .route({
      method: 'GET',
      path: '/billinginfo/{accountId}',
      tags: ['billingInfo'],
      description: 'Returns the billing information for one account specified by account ID.',
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        accountId: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        alt: v.optional(v.literal('json')),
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
        userIp: v.optional(v.string()),
      }),
    )
    .output(BillingInfoSchema),
  getBillinginfoAccountIdBillingId: oc
    .route({
      method: 'GET',
      path: '/billinginfo/{accountId}/{billingId}',
      tags: ['budget'],
      description:
        'Returns the budget information for the adgroup specified by the accountId and billingId.',
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        accountId: v.string(),
        billingId: v.string(),
        alt: v.optional(v.literal('json')),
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
        userIp: v.optional(v.string()),
      }),
    )
    .output(BudgetSchema),
  putBillinginfoAccountIdBillingId: oc
    .route({
      method: 'PUT',
      path: '/billinginfo/{accountId}/{billingId}',
      tags: ['budget'],
      description:
        'Updates the budget amount for the budget of the adgroup specified by the accountId and billingId, with the budget amount in the request.',
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        accountId: v.string(),
        billingId: v.string(),
        alt: v.optional(v.literal('json')),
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
        userIp: v.optional(v.string()),
        budgetAmount: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The daily budget amount in unit amount of the account currency to apply for the billingId provided. This is required for update requests.',
            ),
          ),
        ),
        currencyCode: v.optional(
          v.pipe(
            v.string(),
            v.description('The currency code for the buyer. This cannot be altered here.'),
          ),
        ),
        id: v.optional(
          v.pipe(v.string(), v.description('The unique id that describes this item.')),
        ),
        kind: v.optional(
          v.pipe(
            v.optional(v.string(), 'adexchangebuyer#budget'),
            v.description('The kind of the resource, i.e. "adexchangebuyer#budget".'),
          ),
        ),
      }),
    )
    .output(BudgetSchema),
  patchBillinginfoAccountIdBillingId: oc
    .route({
      method: 'PATCH',
      path: '/billinginfo/{accountId}/{billingId}',
      tags: ['budget'],
      description:
        'Updates the budget amount for the budget of the adgroup specified by the accountId and billingId, with the budget amount in the request. This method supports patch semantics.',
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        accountId: v.string(),
        billingId: v.string(),
        alt: v.optional(v.literal('json')),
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
        userIp: v.optional(v.string()),
        budgetAmount: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The daily budget amount in unit amount of the account currency to apply for the billingId provided. This is required for update requests.',
            ),
          ),
        ),
        currencyCode: v.optional(
          v.pipe(
            v.string(),
            v.description('The currency code for the buyer. This cannot be altered here.'),
          ),
        ),
        id: v.optional(
          v.pipe(v.string(), v.description('The unique id that describes this item.')),
        ),
        kind: v.optional(
          v.pipe(
            v.optional(v.string(), 'adexchangebuyer#budget'),
            v.description('The kind of the resource, i.e. "adexchangebuyer#budget".'),
          ),
        ),
      }),
    )
    .output(BudgetSchema),
  getCreatives: oc
    .route({
      method: 'GET',
      path: '/creatives',
      tags: ['creatives'],
      description:
        "Retrieves a list of the authenticated user's active creatives. A creative will be available 30-40 minutes after submission.",
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        alt: v.optional(v.literal('json')),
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
        userIp: v.optional(v.string()),
        accountId: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer' }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
              ),
            ),
          ),
        ),
        buyerCreativeId: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
        dealsStatusFilter: v.optional(
          v.picklist(['approved', 'conditionally_approved', 'disapproved', 'not_checked']),
        ),
        maxResults: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 1, maximum: 1000 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(1),
            v.maxValue(1000),
          ),
        ),
        openAuctionStatusFilter: v.optional(
          v.picklist(['approved', 'conditionally_approved', 'disapproved', 'not_checked']),
        ),
        pageToken: v.optional(v.string()),
      }),
    )
    .output(CreativesListSchema),
  postCreatives: oc
    .route({
      method: 'POST',
      path: '/creatives',
      tags: ['creatives'],
      description: 'Submit a new creative.',
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        alt: v.optional(v.literal('json')),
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
        userIp: v.optional(v.string()),
        HTMLSnippet: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The HTML snippet that displays the ad when inserted in the web page. If set, videoURL, videoVastXML, and nativeAd should not be set.',
            ),
          ),
        ),
        accountId: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            v.description('Account id.'),
          ),
        ),
        adChoicesDestinationUrl: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The link to the Ad Preferences page. This is only supported for native ads.',
            ),
          ),
        ),
        adTechnologyProviders: v.optional(
          v.partial(
            v.object({
              detectedProviderIds: v.pipe(
                v.array(v.string()),
                v.description(
                  'The detected ad technology provider IDs for this creative. See https://storage.googleapis.com/adx-rtb-dictionaries/providers.csv for mapping of provider ID to provided name, a privacy policy URL, and a list of domains which can be attributed to the provider. If this creative contains provider IDs that are outside of those listed in the `BidRequest.adslot.consented_providers_settings.consented_providers` field on the  Authorized Buyers Real-Time Bidding protocol or the `BidRequest.user.ext.consented_providers_settings.consented_providers` field on the OpenRTB protocol, a bid submitted for a European Economic Area (EEA) user with this creative is not compliant with the GDPR policies as mentioned in the "Third-party Ad Technology Vendors" section of Authorized Buyers Program Guidelines.',
                ),
              ),
              hasUnidentifiedProvider: v.pipe(
                v.boolean(),
                v.description(
                  'Whether the creative contains an unidentified ad technology provider. If true, a bid submitted for a European Economic Area (EEA) user with this creative is not compliant with the GDPR policies as mentioned in the "Third-party Ad Technology Vendors" section of Authorized Buyers Program Guidelines.',
                ),
              ),
            }),
          ),
        ),
        advertiserId: v.optional(
          v.pipe(
            v.array(v.string()),
            v.description(
              'Detected advertiser id, if any. Read-only. This field should not be set in requests.',
            ),
          ),
        ),
        advertiserName: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The name of the company being advertised in the creative. A list of advertisers is provided in the advertisers.txt file.',
            ),
          ),
        ),
        agencyId: v.optional(v.pipe(v.string(), v.description('The agency id for this creative.'))),
        apiUploadTimestamp: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.description(
              'The last upload timestamp of this creative if it was uploaded via API. Read-only. The value of this field is generated, and will be ignored for uploads. (formatted RFC 3339 timestamp).',
            ),
          ),
        ),
        attribute: v.optional(
          v.pipe(
            v.array(
              v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            ),
            v.description(
              'List of buyer selectable attributes for the ads that may be shown from this snippet. Each attribute is represented by an integer as defined in  buyer-declarable-creative-attributes.txt.',
            ),
          ),
        ),
        buyerCreativeId: v.optional(
          v.pipe(
            v.string(),
            v.description('A buyer-specific id identifying the creative in this ad.'),
          ),
        ),
        clickThroughUrl: v.optional(
          v.pipe(
            v.array(v.string()),
            v.description('The set of destination urls for the snippet.'),
          ),
        ),
        corrections: v.optional(
          v.pipe(
            v.array(
              v.partial(
                v.object({
                  contexts: v.pipe(
                    v.array(
                      v.partial(
                        v.object({
                          auctionType: v.pipe(
                            v.array(v.string()),
                            v.description(
                              'Only set when contextType=AUCTION_TYPE. Represents the auction types this correction applies to.',
                            ),
                          ),
                          contextType: v.pipe(
                            v.string(),
                            v.description(
                              'The type of context (e.g., location, platform, auction type, SSL-ness).',
                            ),
                          ),
                          geoCriteriaId: v.pipe(
                            v.array(
                              v.pipe(
                                v.number(),
                                v.integer(),
                                v.minValue(-2147483648),
                                v.maxValue(2147483647),
                              ),
                            ),
                            v.description(
                              'Only set when contextType=LOCATION. Represents the geo criterias this correction applies to.',
                            ),
                          ),
                          platform: v.pipe(
                            v.array(v.string()),
                            v.description(
                              'Only set when contextType=PLATFORM. Represents the platforms this correction applies to.',
                            ),
                          ),
                        }),
                      ),
                    ),
                    v.description(
                      'All known serving contexts containing serving status information.',
                    ),
                  ),
                  details: v.pipe(
                    v.array(v.string()),
                    v.description('Additional details about the correction.'),
                  ),
                  reason: v.pipe(
                    v.string(),
                    v.description('The type of correction that was applied to the creative.'),
                  ),
                }),
              ),
            ),
            v.description(
              'Shows any corrections that were applied to this creative. Read-only. This field should not be set in requests.',
            ),
          ),
        ),
        creativeStatusIdentityType: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Creative status identity type that the creative item applies to. Ad Exchange real-time bidding is migrating to the sizeless creative verification. Originally, Ad Exchange assigned creative verification status to a unique combination of a buyer creative ID and creative dimensions. Post-migration, a single verification status will be assigned at the buyer creative ID level. This field allows to distinguish whether a given creative status applies to a unique combination of a buyer creative ID and creative dimensions, or to a buyer creative ID as a whole.',
            ),
          ),
        ),
        dealsStatus: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Top-level deals status. Read-only. This field should not be set in requests. If disapproved, an entry for auctionType=DIRECT_DEALS (or ALL) in servingRestrictions will also exist. Note that this may be nuanced with other contextual restrictions, in which case it may be preferable to read from servingRestrictions directly.',
            ),
          ),
        ),
        detectedDomains: v.optional(
          v.pipe(
            v.array(v.string()),
            v.description(
              'Detected domains for this creative. Read-only. This field should not be set in requests.',
            ),
          ),
        ),
        filteringReasons: v.optional(
          v.pipe(
            v.partial(
              v.object({
                date: v.pipe(
                  v.string(),
                  v.description(
                    'The date in ISO 8601 format for the data. The data is collected from 00:00:00 to 23:59:59 in PST.',
                  ),
                ),
                reasons: v.pipe(
                  v.array(
                    v.partial(
                      v.object({
                        filteringCount: v.pipe(
                          v.string(),
                          v.description(
                            'The number of times the creative was filtered for the status. The count is aggregated across all publishers on the exchange.',
                          ),
                        ),
                        filteringStatus: v.pipe(
                          v.pipe(
                            v.number(),
                            v.integer(),
                            v.minValue(-2147483648),
                            v.maxValue(2147483647),
                          ),
                          v.description(
                            'The filtering status code as defined in  creative-status-codes.txt.',
                          ),
                        ),
                      }),
                    ),
                  ),
                  v.description('The filtering reasons.'),
                ),
              }),
            ),
            v.description(
              'The filtering reasons for the creative. Read-only. This field should not be set in requests.',
            ),
          ),
        ),
        height: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            v.description('Ad height.'),
          ),
        ),
        impressionTrackingUrl: v.optional(
          v.pipe(
            v.array(v.string()),
            v.description('The set of urls to be called to record an impression.'),
          ),
        ),
        kind: v.optional(
          v.pipe(
            v.optional(v.string(), 'adexchangebuyer#creative'),
            v.description('Resource type.'),
          ),
        ),
        languages: v.optional(
          v.pipe(
            v.array(v.string()),
            v.description(
              'Detected languages for this creative. Read-only. This field should not be set in requests.',
            ),
          ),
        ),
        nativeAd: v.optional(
          v.pipe(
            v.partial(
              v.object({
                advertiser: v.string(),
                appIcon: v.pipe(
                  v.partial(
                    v.object({
                      height: v.pipe(
                        v.number(),
                        v.integer(),
                        v.minValue(-2147483648),
                        v.maxValue(2147483647),
                      ),
                      url: v.string(),
                      width: v.pipe(
                        v.number(),
                        v.integer(),
                        v.minValue(-2147483648),
                        v.maxValue(2147483647),
                      ),
                    }),
                  ),
                  v.description('The app icon, for app download ads.'),
                ),
                body: v.pipe(v.string(), v.description('A long description of the ad.')),
                callToAction: v.pipe(
                  v.string(),
                  v.description('A label for the button that the user is supposed to click.'),
                ),
                clickLinkUrl: v.pipe(
                  v.string(),
                  v.description(
                    'The URL that the browser/SDK will load when the user clicks the ad.',
                  ),
                ),
                clickTrackingUrl: v.pipe(
                  v.string(),
                  v.description('The URL to use for click tracking.'),
                ),
                headline: v.pipe(v.string(), v.description('A short title for the ad.')),
                image: v.pipe(
                  v.partial(
                    v.object({
                      height: v.pipe(
                        v.number(),
                        v.integer(),
                        v.minValue(-2147483648),
                        v.maxValue(2147483647),
                      ),
                      url: v.string(),
                      width: v.pipe(
                        v.number(),
                        v.integer(),
                        v.minValue(-2147483648),
                        v.maxValue(2147483647),
                      ),
                    }),
                  ),
                  v.description('A large image.'),
                ),
                impressionTrackingUrl: v.pipe(
                  v.array(v.string()),
                  v.description('The URLs are called when the impression is rendered.'),
                ),
                logo: v.pipe(
                  v.partial(
                    v.object({
                      height: v.pipe(
                        v.number(),
                        v.integer(),
                        v.minValue(-2147483648),
                        v.maxValue(2147483647),
                      ),
                      url: v.string(),
                      width: v.pipe(
                        v.number(),
                        v.integer(),
                        v.minValue(-2147483648),
                        v.maxValue(2147483647),
                      ),
                    }),
                  ),
                  v.description('A smaller image, for the advertiser logo.'),
                ),
                price: v.pipe(
                  v.string(),
                  v.description('The price of the promoted app including the currency info.'),
                ),
                starRating: v.pipe(
                  v.number(),
                  v.description('The app rating in the app store. Must be in the range [0-5].'),
                ),
                videoURL: v.pipe(
                  v.string(),
                  v.description(
                    'The URL of the XML VAST for a native ad. Note this is a separate field from resource.video_url.',
                  ),
                ),
              }),
            ),
            v.description(
              'If nativeAd is set, HTMLSnippet, videoVastXML, and the videoURL outside of nativeAd should not be set. (The videoURL inside nativeAd can be set.)',
            ),
          ),
        ),
        openAuctionStatus: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Top-level open auction status. Read-only. This field should not be set in requests. If disapproved, an entry for auctionType=OPEN_AUCTION (or ALL) in servingRestrictions will also exist. Note that this may be nuanced with other contextual restrictions, in which case it may be preferable to read from ServingRestrictions directly.',
            ),
          ),
        ),
        productCategories: v.optional(
          v.pipe(
            v.array(
              v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            ),
            v.description(
              'Detected product categories, if any. Each category is represented by an integer as defined in  ad-product-categories.txt. Read-only. This field should not be set in requests.',
            ),
          ),
        ),
        restrictedCategories: v.optional(
          v.pipe(
            v.array(
              v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            ),
            v.description(
              'All restricted categories for the ads that may be shown from this snippet. Each category is represented by an integer as defined in the  ad-restricted-categories.txt.',
            ),
          ),
        ),
        sensitiveCategories: v.optional(
          v.pipe(
            v.array(
              v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            ),
            v.description(
              'Detected sensitive categories, if any. Each category is represented by an integer as defined in  ad-sensitive-categories.txt. Read-only. This field should not be set in requests.',
            ),
          ),
        ),
        servingRestrictions: v.optional(
          v.pipe(
            v.array(
              v.partial(
                v.object({
                  contexts: v.pipe(
                    v.array(
                      v.partial(
                        v.object({
                          auctionType: v.pipe(
                            v.array(v.string()),
                            v.description(
                              'Only set when contextType=AUCTION_TYPE. Represents the auction types this restriction applies to.',
                            ),
                          ),
                          contextType: v.pipe(
                            v.string(),
                            v.description(
                              'The type of context (e.g., location, platform, auction type, SSL-ness).',
                            ),
                          ),
                          geoCriteriaId: v.pipe(
                            v.array(
                              v.pipe(
                                v.number(),
                                v.integer(),
                                v.minValue(-2147483648),
                                v.maxValue(2147483647),
                              ),
                            ),
                            v.description(
                              'Only set when contextType=LOCATION. Represents the geo criterias this restriction applies to. Impressions are considered to match a context if either the user location or publisher location matches a given geoCriteriaId.',
                            ),
                          ),
                          platform: v.pipe(
                            v.array(v.string()),
                            v.description(
                              'Only set when contextType=PLATFORM. Represents the platforms this restriction applies to.',
                            ),
                          ),
                        }),
                      ),
                    ),
                    v.description('All known contexts/restrictions.'),
                  ),
                  disapprovalReasons: v.pipe(
                    v.array(
                      v.partial(
                        v.object({
                          details: v.pipe(
                            v.array(v.string()),
                            v.description('Additional details about the reason for disapproval.'),
                          ),
                          reason: v.pipe(
                            v.string(),
                            v.description('The categorized reason for disapproval.'),
                          ),
                        }),
                      ),
                    ),
                    v.description(
                      'The reasons for disapproval within this restriction, if any. Note that not all disapproval reasons may be categorized, so it is possible for the creative to have a status of DISAPPROVED or CONDITIONALLY_APPROVED with an empty list for disapproval_reasons. In this case, please reach out to your TAM to help debug the issue.',
                    ),
                  ),
                  reason: v.pipe(
                    v.string(),
                    v.description(
                      'Why the creative is ineligible to serve in this context (e.g., it has been explicitly disapproved or is pending review).',
                    ),
                  ),
                }),
              ),
            ),
            v.description(
              'The granular status of this ad in specific contexts. A context here relates to where something ultimately serves (for example, a physical location, a platform, an HTTPS vs HTTP request, or the type of auction). Read-only. This field should not be set in requests. See the examples in the Creatives guide for more details.',
            ),
          ),
        ),
        vendorType: v.optional(
          v.pipe(
            v.array(
              v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            ),
            v.description(
              'List of vendor types for the ads that may be shown from this snippet. Each vendor type is represented by an integer as defined in vendors.txt.',
            ),
          ),
        ),
        version: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            v.description(
              'The version for this creative. Read-only. This field should not be set in requests.',
            ),
          ),
        ),
        videoURL: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The URL to fetch a video ad. If set, HTMLSnippet, videoVastXML, and nativeAd should not be set. Note, this is different from resource.native_ad.video_url above.',
            ),
          ),
        ),
        videoVastXML: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The contents of a VAST document for a video ad. This document should conform to the VAST 2.0 or 3.0 standard. If set, HTMLSnippet, videoURL, and nativeAd and should not be set.',
            ),
          ),
        ),
        width: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            v.description('Ad width.'),
          ),
        ),
      }),
    )
    .output(CreativeSchema),
  getCreativesAccountIdBuyerCreativeId: oc
    .route({
      method: 'GET',
      path: '/creatives/{accountId}/{buyerCreativeId}',
      tags: ['creatives'],
      description:
        'Gets the status for a single creative. A creative will be available 30-40 minutes after submission.',
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        accountId: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        buyerCreativeId: v.string(),
        alt: v.optional(v.literal('json')),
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
        userIp: v.optional(v.string()),
      }),
    )
    .output(CreativeSchema),
  postCreativesAccountIdBuyerCreativeIdAddDealDealId: oc
    .route({
      method: 'POST',
      path: '/creatives/{accountId}/{buyerCreativeId}/addDeal/{dealId}',
      tags: ['creatives'],
      description: 'Add a deal id association for the creative.',
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        accountId: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        buyerCreativeId: v.string(),
        dealId: v.string(),
        alt: v.optional(v.literal('json')),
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
        userIp: v.optional(v.string()),
      }),
    ),
  getCreativesAccountIdBuyerCreativeIdListDeals: oc
    .route({
      method: 'GET',
      path: '/creatives/{accountId}/{buyerCreativeId}/listDeals',
      tags: ['creatives'],
      description: 'Lists the external deal ids associated with the creative.',
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        accountId: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        buyerCreativeId: v.string(),
        alt: v.optional(v.literal('json')),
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
        userIp: v.optional(v.string()),
      }),
    )
    .output(CreativeDealIdsSchema),
  postCreativesAccountIdBuyerCreativeIdRemoveDealDealId: oc
    .route({
      method: 'POST',
      path: '/creatives/{accountId}/{buyerCreativeId}/removeDeal/{dealId}',
      tags: ['creatives'],
      description: 'Remove a deal id associated with the creative.',
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        accountId: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        buyerCreativeId: v.string(),
        dealId: v.string(),
        alt: v.optional(v.literal('json')),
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
        userIp: v.optional(v.string()),
      }),
    ),
  getPerformancereport: oc
    .route({
      method: 'GET',
      path: '/performancereport',
      tags: ['performanceReport'],
      description: "Retrieves the authenticated user's list of performance metrics.",
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        alt: v.optional(v.literal('json')),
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
        userIp: v.optional(v.string()),
        accountId: v.string(),
        endDateTime: v.string(),
        startDateTime: v.string(),
        maxResults: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 1, maximum: 1000 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(1),
            v.maxValue(1000),
          ),
        ),
        pageToken: v.optional(v.string()),
      }),
    )
    .output(PerformanceReportListSchema),
  getPretargetingconfigsAccountId: oc
    .route({
      method: 'GET',
      path: '/pretargetingconfigs/{accountId}',
      tags: ['pretargetingConfig'],
      description: "Retrieves a list of the authenticated user's pretargeting configurations.",
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        accountId: v.string(),
        alt: v.optional(v.literal('json')),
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
        userIp: v.optional(v.string()),
      }),
    )
    .output(PretargetingConfigListSchema),
  postPretargetingconfigsAccountId: oc
    .route({
      method: 'POST',
      path: '/pretargetingconfigs/{accountId}',
      tags: ['pretargetingConfig'],
      description: 'Inserts a new pretargeting configuration.',
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        accountId: v.string(),
        alt: v.optional(v.literal('json')),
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
        userIp: v.optional(v.string()),
        billingId: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The id for billing purposes, provided for reference. Leave this field blank for insert requests; the id will be generated automatically.',
            ),
          ),
        ),
        configId: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The config id; generated automatically. Leave this field blank for insert requests.',
            ),
          ),
        ),
        configName: v.optional(
          v.pipe(
            v.string(),
            v.description('The name of the config. Must be unique. Required for all requests.'),
          ),
        ),
        creativeType: v.optional(
          v.pipe(
            v.array(v.string()),
            v.description(
              'List must contain exactly one of PRETARGETING_CREATIVE_TYPE_HTML or PRETARGETING_CREATIVE_TYPE_VIDEO.',
            ),
          ),
        ),
        dimensions: v.optional(
          v.pipe(
            v.array(
              v.partial(
                v.object({
                  height: v.pipe(v.string(), v.description('Height in pixels.')),
                  width: v.pipe(v.string(), v.description('Width in pixels.')),
                }),
              ),
            ),
            v.description(
              'Requests which allow one of these (width, height) pairs will match. All pairs must be supported ad dimensions.',
            ),
          ),
        ),
        excludedContentLabels: v.optional(
          v.pipe(
            v.array(v.string()),
            v.description(
              'Requests with any of these content labels will not match. Values are from content-labels.txt in the downloadable files section.',
            ),
          ),
        ),
        excludedGeoCriteriaIds: v.optional(
          v.pipe(
            v.array(v.string()),
            v.description('Requests containing any of these geo criteria ids will not match.'),
          ),
        ),
        excludedPlacements: v.optional(
          v.pipe(
            v.array(
              v.partial(
                v.object({
                  token: v.pipe(
                    v.string(),
                    v.description(
                      'The value of the placement. Interpretation depends on the placement type, e.g. URL for a site placement, channel name for a channel placement, app id for a mobile app placement.',
                    ),
                  ),
                  type: v.pipe(v.string(), v.description('The type of the placement.')),
                }),
              ),
            ),
            v.description('Requests containing any of these placements will not match.'),
          ),
        ),
        excludedUserLists: v.optional(
          v.pipe(
            v.array(v.string()),
            v.description('Requests containing any of these users list ids will not match.'),
          ),
        ),
        excludedVerticals: v.optional(
          v.pipe(
            v.array(v.string()),
            v.description(
              'Requests containing any of these vertical ids will not match. Values are from the publisher-verticals.txt file in the downloadable files section.',
            ),
          ),
        ),
        geoCriteriaIds: v.optional(
          v.pipe(
            v.array(v.string()),
            v.description('Requests containing any of these geo criteria ids will match.'),
          ),
        ),
        isActive: v.optional(
          v.pipe(
            v.boolean(),
            v.description('Whether this config is active. Required for all requests.'),
          ),
        ),
        kind: v.optional(
          v.pipe(
            v.optional(v.string(), 'adexchangebuyer#pretargetingConfig'),
            v.description('The kind of the resource, i.e. "adexchangebuyer#pretargetingConfig".'),
          ),
        ),
        languages: v.optional(
          v.pipe(
            v.array(v.string()),
            v.description('Request containing any of these language codes will match.'),
          ),
        ),
        maximumQps: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The maximum QPS allocated to this pretargeting configuration, used for pretargeting-level QPS limits. By default, this is not set, which indicates that there is no QPS limit at the configuration level (a global or account-level limit may still be imposed).',
            ),
          ),
        ),
        minimumViewabilityDecile: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            v.description(
              'Requests where the predicted viewability is below the specified decile will not match. E.g. if the buyer sets this value to 5, requests from slots where the predicted viewability is below 50% will not match. If the predicted viewability is unknown this field will be ignored.',
            ),
          ),
        ),
        mobileCarriers: v.optional(
          v.pipe(
            v.array(v.string()),
            v.description(
              'Requests containing any of these mobile carrier ids will match. Values are from mobile-carriers.csv in the downloadable files section.',
            ),
          ),
        ),
        mobileDevices: v.optional(
          v.pipe(
            v.array(v.string()),
            v.description(
              'Requests containing any of these mobile device ids will match. Values are from mobile-devices.csv in the downloadable files section.',
            ),
          ),
        ),
        mobileOperatingSystemVersions: v.optional(
          v.pipe(
            v.array(v.string()),
            v.description(
              'Requests containing any of these mobile operating system version ids will match. Values are from mobile-os.csv in the downloadable files section.',
            ),
          ),
        ),
        placements: v.optional(
          v.pipe(
            v.array(
              v.partial(
                v.object({
                  token: v.pipe(
                    v.string(),
                    v.description(
                      'The value of the placement. Interpretation depends on the placement type, e.g. URL for a site placement, channel name for a channel placement, app id for a mobile app placement.',
                    ),
                  ),
                  type: v.pipe(v.string(), v.description('The type of the placement.')),
                }),
              ),
            ),
            v.description('Requests containing any of these placements will match.'),
          ),
        ),
        platforms: v.optional(
          v.pipe(
            v.array(v.string()),
            v.description(
              'Requests matching any of these platforms will match. Possible values are PRETARGETING_PLATFORM_MOBILE, PRETARGETING_PLATFORM_DESKTOP, and PRETARGETING_PLATFORM_TABLET.',
            ),
          ),
        ),
        supportedCreativeAttributes: v.optional(
          v.pipe(
            v.array(v.string()),
            v.description(
              'Creative attributes should be declared here if all creatives corresponding to this pretargeting configuration have that creative attribute. Values are from pretargetable-creative-attributes.txt in the downloadable files section.',
            ),
          ),
        ),
        userIdentifierDataRequired: v.optional(
          v.pipe(
            v.array(v.string()),
            v.description(
              "Requests containing the specified type of user data will match. Possible values are HOSTED_MATCH_DATA, which means the request is cookie-targetable and has a match in the buyer's hosted match table, and COOKIE_OR_IDFA, which means the request has either a targetable cookie or an iOS IDFA.",
            ),
          ),
        ),
        userLists: v.optional(
          v.pipe(
            v.array(v.string()),
            v.description('Requests containing any of these user list ids will match.'),
          ),
        ),
        vendorTypes: v.optional(
          v.pipe(
            v.array(v.string()),
            v.description(
              'Requests that allow any of these vendor ids will match. Values are from vendors.txt in the downloadable files section.',
            ),
          ),
        ),
        verticals: v.optional(
          v.pipe(
            v.array(v.string()),
            v.description('Requests containing any of these vertical ids will match.'),
          ),
        ),
        videoPlayerSizes: v.optional(
          v.pipe(
            v.array(
              v.partial(
                v.object({
                  aspectRatio: v.pipe(
                    v.string(),
                    v.description(
                      'The type of aspect ratio. Leave this field blank to match all aspect ratios.',
                    ),
                  ),
                  minHeight: v.pipe(
                    v.string(),
                    v.description(
                      'The minimum player height in pixels. Leave this field blank to match any player height.',
                    ),
                  ),
                  minWidth: v.pipe(
                    v.string(),
                    v.description(
                      'The minimum player width in pixels. Leave this field blank to match any player width.',
                    ),
                  ),
                }),
              ),
            ),
            v.description(
              'Video requests satisfying any of these player size constraints will match.',
            ),
          ),
        ),
      }),
    )
    .output(PretargetingConfigSchema),
  getPretargetingconfigsAccountIdConfigId: oc
    .route({
      method: 'GET',
      path: '/pretargetingconfigs/{accountId}/{configId}',
      tags: ['pretargetingConfig'],
      description: 'Gets a specific pretargeting configuration',
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        accountId: v.string(),
        configId: v.string(),
        alt: v.optional(v.literal('json')),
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
        userIp: v.optional(v.string()),
      }),
    )
    .output(PretargetingConfigSchema),
  putPretargetingconfigsAccountIdConfigId: oc
    .route({
      method: 'PUT',
      path: '/pretargetingconfigs/{accountId}/{configId}',
      tags: ['pretargetingConfig'],
      description: 'Updates an existing pretargeting config.',
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        accountId: v.string(),
        configId: v.string(),
        alt: v.optional(v.literal('json')),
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
        userIp: v.optional(v.string()),
        billingId: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The id for billing purposes, provided for reference. Leave this field blank for insert requests; the id will be generated automatically.',
            ),
          ),
        ),
        configName: v.optional(
          v.pipe(
            v.string(),
            v.description('The name of the config. Must be unique. Required for all requests.'),
          ),
        ),
        creativeType: v.optional(
          v.pipe(
            v.array(v.string()),
            v.description(
              'List must contain exactly one of PRETARGETING_CREATIVE_TYPE_HTML or PRETARGETING_CREATIVE_TYPE_VIDEO.',
            ),
          ),
        ),
        dimensions: v.optional(
          v.pipe(
            v.array(
              v.partial(
                v.object({
                  height: v.pipe(v.string(), v.description('Height in pixels.')),
                  width: v.pipe(v.string(), v.description('Width in pixels.')),
                }),
              ),
            ),
            v.description(
              'Requests which allow one of these (width, height) pairs will match. All pairs must be supported ad dimensions.',
            ),
          ),
        ),
        excludedContentLabels: v.optional(
          v.pipe(
            v.array(v.string()),
            v.description(
              'Requests with any of these content labels will not match. Values are from content-labels.txt in the downloadable files section.',
            ),
          ),
        ),
        excludedGeoCriteriaIds: v.optional(
          v.pipe(
            v.array(v.string()),
            v.description('Requests containing any of these geo criteria ids will not match.'),
          ),
        ),
        excludedPlacements: v.optional(
          v.pipe(
            v.array(
              v.partial(
                v.object({
                  token: v.pipe(
                    v.string(),
                    v.description(
                      'The value of the placement. Interpretation depends on the placement type, e.g. URL for a site placement, channel name for a channel placement, app id for a mobile app placement.',
                    ),
                  ),
                  type: v.pipe(v.string(), v.description('The type of the placement.')),
                }),
              ),
            ),
            v.description('Requests containing any of these placements will not match.'),
          ),
        ),
        excludedUserLists: v.optional(
          v.pipe(
            v.array(v.string()),
            v.description('Requests containing any of these users list ids will not match.'),
          ),
        ),
        excludedVerticals: v.optional(
          v.pipe(
            v.array(v.string()),
            v.description(
              'Requests containing any of these vertical ids will not match. Values are from the publisher-verticals.txt file in the downloadable files section.',
            ),
          ),
        ),
        geoCriteriaIds: v.optional(
          v.pipe(
            v.array(v.string()),
            v.description('Requests containing any of these geo criteria ids will match.'),
          ),
        ),
        isActive: v.optional(
          v.pipe(
            v.boolean(),
            v.description('Whether this config is active. Required for all requests.'),
          ),
        ),
        kind: v.optional(
          v.pipe(
            v.optional(v.string(), 'adexchangebuyer#pretargetingConfig'),
            v.description('The kind of the resource, i.e. "adexchangebuyer#pretargetingConfig".'),
          ),
        ),
        languages: v.optional(
          v.pipe(
            v.array(v.string()),
            v.description('Request containing any of these language codes will match.'),
          ),
        ),
        maximumQps: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The maximum QPS allocated to this pretargeting configuration, used for pretargeting-level QPS limits. By default, this is not set, which indicates that there is no QPS limit at the configuration level (a global or account-level limit may still be imposed).',
            ),
          ),
        ),
        minimumViewabilityDecile: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            v.description(
              'Requests where the predicted viewability is below the specified decile will not match. E.g. if the buyer sets this value to 5, requests from slots where the predicted viewability is below 50% will not match. If the predicted viewability is unknown this field will be ignored.',
            ),
          ),
        ),
        mobileCarriers: v.optional(
          v.pipe(
            v.array(v.string()),
            v.description(
              'Requests containing any of these mobile carrier ids will match. Values are from mobile-carriers.csv in the downloadable files section.',
            ),
          ),
        ),
        mobileDevices: v.optional(
          v.pipe(
            v.array(v.string()),
            v.description(
              'Requests containing any of these mobile device ids will match. Values are from mobile-devices.csv in the downloadable files section.',
            ),
          ),
        ),
        mobileOperatingSystemVersions: v.optional(
          v.pipe(
            v.array(v.string()),
            v.description(
              'Requests containing any of these mobile operating system version ids will match. Values are from mobile-os.csv in the downloadable files section.',
            ),
          ),
        ),
        placements: v.optional(
          v.pipe(
            v.array(
              v.partial(
                v.object({
                  token: v.pipe(
                    v.string(),
                    v.description(
                      'The value of the placement. Interpretation depends on the placement type, e.g. URL for a site placement, channel name for a channel placement, app id for a mobile app placement.',
                    ),
                  ),
                  type: v.pipe(v.string(), v.description('The type of the placement.')),
                }),
              ),
            ),
            v.description('Requests containing any of these placements will match.'),
          ),
        ),
        platforms: v.optional(
          v.pipe(
            v.array(v.string()),
            v.description(
              'Requests matching any of these platforms will match. Possible values are PRETARGETING_PLATFORM_MOBILE, PRETARGETING_PLATFORM_DESKTOP, and PRETARGETING_PLATFORM_TABLET.',
            ),
          ),
        ),
        supportedCreativeAttributes: v.optional(
          v.pipe(
            v.array(v.string()),
            v.description(
              'Creative attributes should be declared here if all creatives corresponding to this pretargeting configuration have that creative attribute. Values are from pretargetable-creative-attributes.txt in the downloadable files section.',
            ),
          ),
        ),
        userIdentifierDataRequired: v.optional(
          v.pipe(
            v.array(v.string()),
            v.description(
              "Requests containing the specified type of user data will match. Possible values are HOSTED_MATCH_DATA, which means the request is cookie-targetable and has a match in the buyer's hosted match table, and COOKIE_OR_IDFA, which means the request has either a targetable cookie or an iOS IDFA.",
            ),
          ),
        ),
        userLists: v.optional(
          v.pipe(
            v.array(v.string()),
            v.description('Requests containing any of these user list ids will match.'),
          ),
        ),
        vendorTypes: v.optional(
          v.pipe(
            v.array(v.string()),
            v.description(
              'Requests that allow any of these vendor ids will match. Values are from vendors.txt in the downloadable files section.',
            ),
          ),
        ),
        verticals: v.optional(
          v.pipe(
            v.array(v.string()),
            v.description('Requests containing any of these vertical ids will match.'),
          ),
        ),
        videoPlayerSizes: v.optional(
          v.pipe(
            v.array(
              v.partial(
                v.object({
                  aspectRatio: v.pipe(
                    v.string(),
                    v.description(
                      'The type of aspect ratio. Leave this field blank to match all aspect ratios.',
                    ),
                  ),
                  minHeight: v.pipe(
                    v.string(),
                    v.description(
                      'The minimum player height in pixels. Leave this field blank to match any player height.',
                    ),
                  ),
                  minWidth: v.pipe(
                    v.string(),
                    v.description(
                      'The minimum player width in pixels. Leave this field blank to match any player width.',
                    ),
                  ),
                }),
              ),
            ),
            v.description(
              'Video requests satisfying any of these player size constraints will match.',
            ),
          ),
        ),
      }),
    )
    .output(PretargetingConfigSchema),
  deletePretargetingconfigsAccountIdConfigId: oc
    .route({
      method: 'DELETE',
      path: '/pretargetingconfigs/{accountId}/{configId}',
      tags: ['pretargetingConfig'],
      description: 'Deletes an existing pretargeting config.',
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        accountId: v.string(),
        configId: v.string(),
        alt: v.optional(v.literal('json')),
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
        userIp: v.optional(v.string()),
      }),
    ),
  patchPretargetingconfigsAccountIdConfigId: oc
    .route({
      method: 'PATCH',
      path: '/pretargetingconfigs/{accountId}/{configId}',
      tags: ['pretargetingConfig'],
      description: 'Updates an existing pretargeting config. This method supports patch semantics.',
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        accountId: v.string(),
        configId: v.string(),
        alt: v.optional(v.literal('json')),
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
        userIp: v.optional(v.string()),
        billingId: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The id for billing purposes, provided for reference. Leave this field blank for insert requests; the id will be generated automatically.',
            ),
          ),
        ),
        configName: v.optional(
          v.pipe(
            v.string(),
            v.description('The name of the config. Must be unique. Required for all requests.'),
          ),
        ),
        creativeType: v.optional(
          v.pipe(
            v.array(v.string()),
            v.description(
              'List must contain exactly one of PRETARGETING_CREATIVE_TYPE_HTML or PRETARGETING_CREATIVE_TYPE_VIDEO.',
            ),
          ),
        ),
        dimensions: v.optional(
          v.pipe(
            v.array(
              v.partial(
                v.object({
                  height: v.pipe(v.string(), v.description('Height in pixels.')),
                  width: v.pipe(v.string(), v.description('Width in pixels.')),
                }),
              ),
            ),
            v.description(
              'Requests which allow one of these (width, height) pairs will match. All pairs must be supported ad dimensions.',
            ),
          ),
        ),
        excludedContentLabels: v.optional(
          v.pipe(
            v.array(v.string()),
            v.description(
              'Requests with any of these content labels will not match. Values are from content-labels.txt in the downloadable files section.',
            ),
          ),
        ),
        excludedGeoCriteriaIds: v.optional(
          v.pipe(
            v.array(v.string()),
            v.description('Requests containing any of these geo criteria ids will not match.'),
          ),
        ),
        excludedPlacements: v.optional(
          v.pipe(
            v.array(
              v.partial(
                v.object({
                  token: v.pipe(
                    v.string(),
                    v.description(
                      'The value of the placement. Interpretation depends on the placement type, e.g. URL for a site placement, channel name for a channel placement, app id for a mobile app placement.',
                    ),
                  ),
                  type: v.pipe(v.string(), v.description('The type of the placement.')),
                }),
              ),
            ),
            v.description('Requests containing any of these placements will not match.'),
          ),
        ),
        excludedUserLists: v.optional(
          v.pipe(
            v.array(v.string()),
            v.description('Requests containing any of these users list ids will not match.'),
          ),
        ),
        excludedVerticals: v.optional(
          v.pipe(
            v.array(v.string()),
            v.description(
              'Requests containing any of these vertical ids will not match. Values are from the publisher-verticals.txt file in the downloadable files section.',
            ),
          ),
        ),
        geoCriteriaIds: v.optional(
          v.pipe(
            v.array(v.string()),
            v.description('Requests containing any of these geo criteria ids will match.'),
          ),
        ),
        isActive: v.optional(
          v.pipe(
            v.boolean(),
            v.description('Whether this config is active. Required for all requests.'),
          ),
        ),
        kind: v.optional(
          v.pipe(
            v.optional(v.string(), 'adexchangebuyer#pretargetingConfig'),
            v.description('The kind of the resource, i.e. "adexchangebuyer#pretargetingConfig".'),
          ),
        ),
        languages: v.optional(
          v.pipe(
            v.array(v.string()),
            v.description('Request containing any of these language codes will match.'),
          ),
        ),
        maximumQps: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The maximum QPS allocated to this pretargeting configuration, used for pretargeting-level QPS limits. By default, this is not set, which indicates that there is no QPS limit at the configuration level (a global or account-level limit may still be imposed).',
            ),
          ),
        ),
        minimumViewabilityDecile: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            v.description(
              'Requests where the predicted viewability is below the specified decile will not match. E.g. if the buyer sets this value to 5, requests from slots where the predicted viewability is below 50% will not match. If the predicted viewability is unknown this field will be ignored.',
            ),
          ),
        ),
        mobileCarriers: v.optional(
          v.pipe(
            v.array(v.string()),
            v.description(
              'Requests containing any of these mobile carrier ids will match. Values are from mobile-carriers.csv in the downloadable files section.',
            ),
          ),
        ),
        mobileDevices: v.optional(
          v.pipe(
            v.array(v.string()),
            v.description(
              'Requests containing any of these mobile device ids will match. Values are from mobile-devices.csv in the downloadable files section.',
            ),
          ),
        ),
        mobileOperatingSystemVersions: v.optional(
          v.pipe(
            v.array(v.string()),
            v.description(
              'Requests containing any of these mobile operating system version ids will match. Values are from mobile-os.csv in the downloadable files section.',
            ),
          ),
        ),
        placements: v.optional(
          v.pipe(
            v.array(
              v.partial(
                v.object({
                  token: v.pipe(
                    v.string(),
                    v.description(
                      'The value of the placement. Interpretation depends on the placement type, e.g. URL for a site placement, channel name for a channel placement, app id for a mobile app placement.',
                    ),
                  ),
                  type: v.pipe(v.string(), v.description('The type of the placement.')),
                }),
              ),
            ),
            v.description('Requests containing any of these placements will match.'),
          ),
        ),
        platforms: v.optional(
          v.pipe(
            v.array(v.string()),
            v.description(
              'Requests matching any of these platforms will match. Possible values are PRETARGETING_PLATFORM_MOBILE, PRETARGETING_PLATFORM_DESKTOP, and PRETARGETING_PLATFORM_TABLET.',
            ),
          ),
        ),
        supportedCreativeAttributes: v.optional(
          v.pipe(
            v.array(v.string()),
            v.description(
              'Creative attributes should be declared here if all creatives corresponding to this pretargeting configuration have that creative attribute. Values are from pretargetable-creative-attributes.txt in the downloadable files section.',
            ),
          ),
        ),
        userIdentifierDataRequired: v.optional(
          v.pipe(
            v.array(v.string()),
            v.description(
              "Requests containing the specified type of user data will match. Possible values are HOSTED_MATCH_DATA, which means the request is cookie-targetable and has a match in the buyer's hosted match table, and COOKIE_OR_IDFA, which means the request has either a targetable cookie or an iOS IDFA.",
            ),
          ),
        ),
        userLists: v.optional(
          v.pipe(
            v.array(v.string()),
            v.description('Requests containing any of these user list ids will match.'),
          ),
        ),
        vendorTypes: v.optional(
          v.pipe(
            v.array(v.string()),
            v.description(
              'Requests that allow any of these vendor ids will match. Values are from vendors.txt in the downloadable files section.',
            ),
          ),
        ),
        verticals: v.optional(
          v.pipe(
            v.array(v.string()),
            v.description('Requests containing any of these vertical ids will match.'),
          ),
        ),
        videoPlayerSizes: v.optional(
          v.pipe(
            v.array(
              v.partial(
                v.object({
                  aspectRatio: v.pipe(
                    v.string(),
                    v.description(
                      'The type of aspect ratio. Leave this field blank to match all aspect ratios.',
                    ),
                  ),
                  minHeight: v.pipe(
                    v.string(),
                    v.description(
                      'The minimum player height in pixels. Leave this field blank to match any player height.',
                    ),
                  ),
                  minWidth: v.pipe(
                    v.string(),
                    v.description(
                      'The minimum player width in pixels. Leave this field blank to match any player width.',
                    ),
                  ),
                }),
              ),
            ),
            v.description(
              'Video requests satisfying any of these player size constraints will match.',
            ),
          ),
        ),
      }),
    )
    .output(PretargetingConfigSchema),
  postPrivateauctionPrivateAuctionIdUpdateproposal: oc
    .route({
      method: 'POST',
      path: '/privateauction/{privateAuctionId}/updateproposal',
      tags: ['marketplaceprivateauction'],
      description: 'Update a given private auction proposal',
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        privateAuctionId: v.string(),
        alt: v.optional(v.literal('json')),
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
        userIp: v.optional(v.string()),
        externalDealId: v.optional(
          v.pipe(v.string(), v.description('The externalDealId of the deal to be updated.')),
        ),
        note: v.optional(MarketplaceNoteSchema),
        proposalRevisionNumber: v.optional(
          v.pipe(
            v.string(),
            v.description('The current revision number of the proposal to be updated.'),
          ),
        ),
        updateAction: v.optional(
          v.pipe(v.string(), v.description('The proposed action on the private auction proposal.')),
        ),
      }),
    ),
  getProductsSearch: oc
    .route({
      method: 'GET',
      path: '/products/search',
      tags: ['products'],
      description: 'Gets the requested product.',
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        alt: v.optional(v.literal('json')),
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
        userIp: v.optional(v.string()),
        pqlQuery: v.optional(v.string()),
      }),
    )
    .output(GetOffersResponseSchema),
  getProductsProductId: oc
    .route({
      method: 'GET',
      path: '/products/{productId}',
      tags: ['products'],
      description: 'Gets the requested product by id.',
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        productId: v.string(),
        alt: v.optional(v.literal('json')),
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
        userIp: v.optional(v.string()),
      }),
    )
    .output(ProductSchema),
  postProposalsInsert: oc
    .route({
      method: 'POST',
      path: '/proposals/insert',
      tags: ['proposals'],
      description: 'Create the given list of proposals',
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        alt: v.optional(v.literal('json')),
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
        userIp: v.optional(v.string()),
        proposals: v.optional(
          v.pipe(v.array(ProposalSchema), v.description('The list of proposals to create.')),
        ),
        webPropertyCode: v.optional(
          v.pipe(v.string(), v.description('Web property id of the seller creating these orders')),
        ),
      }),
    )
    .output(CreateOrdersResponseSchema),
  getProposalsSearch: oc
    .route({
      method: 'GET',
      path: '/proposals/search',
      tags: ['proposals'],
      description: 'Search for proposals using pql query',
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        alt: v.optional(v.literal('json')),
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
        userIp: v.optional(v.string()),
        pqlQuery: v.optional(v.string()),
      }),
    )
    .output(GetOrdersResponseSchema),
  getProposalsProposalId: oc
    .route({
      method: 'GET',
      path: '/proposals/{proposalId}',
      tags: ['proposals'],
      description: 'Get a proposal given its id',
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        proposalId: v.string(),
        alt: v.optional(v.literal('json')),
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
        userIp: v.optional(v.string()),
      }),
    )
    .output(ProposalSchema),
  getProposalsProposalIdDeals: oc
    .route({
      method: 'GET',
      path: '/proposals/{proposalId}/deals',
      tags: ['marketplacedeals'],
      description: 'List all the deals for a given proposal',
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        proposalId: v.string(),
        alt: v.optional(v.literal('json')),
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
        userIp: v.optional(v.string()),
        pqlQuery: v.optional(v.string()),
      }),
    )
    .output(GetOrderDealsResponseSchema),
  postProposalsProposalIdDealsDelete: oc
    .route({
      method: 'POST',
      path: '/proposals/{proposalId}/deals/delete',
      tags: ['marketplacedeals'],
      description: 'Delete the specified deals from the proposal',
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        proposalId: v.string(),
        alt: v.optional(v.literal('json')),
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
        userIp: v.optional(v.string()),
        dealIds: v.optional(
          v.pipe(
            v.array(v.string()),
            v.description('List of deals to delete for a given proposal'),
          ),
        ),
        proposalRevisionNumber: v.optional(
          v.pipe(v.string(), v.description('The last known proposal revision number.')),
        ),
        updateAction: v.optional(
          v.pipe(v.string(), v.description('Indicates an optional action to take on the proposal')),
        ),
      }),
    )
    .output(DeleteOrderDealsResponseSchema),
  postProposalsProposalIdDealsInsert: oc
    .route({
      method: 'POST',
      path: '/proposals/{proposalId}/deals/insert',
      tags: ['marketplacedeals'],
      description: 'Add new deals for the specified proposal',
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        proposalId: v.string(),
        alt: v.optional(v.literal('json')),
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
        userIp: v.optional(v.string()),
        deals: v.optional(
          v.pipe(v.array(MarketplaceDealSchema), v.description('The list of deals to add')),
        ),
        proposalRevisionNumber: v.optional(
          v.pipe(v.string(), v.description('The last known proposal revision number.')),
        ),
        updateAction: v.optional(
          v.pipe(v.string(), v.description('Indicates an optional action to take on the proposal')),
        ),
      }),
    )
    .output(AddOrderDealsResponseSchema),
  postProposalsProposalIdDealsUpdate: oc
    .route({
      method: 'POST',
      path: '/proposals/{proposalId}/deals/update',
      tags: ['marketplacedeals'],
      description: 'Replaces all the deals in the proposal with the passed in deals',
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        proposalId: v.string(),
        alt: v.optional(v.literal('json')),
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
        userIp: v.optional(v.string()),
        deals: v.optional(
          v.pipe(
            v.array(MarketplaceDealSchema),
            v.description(
              'List of deals to edit. Service may perform 3 different operations based on comparison of deals in this list vs deals already persisted in database: 1. Add new deal to proposal If a deal in this list does not exist in the proposal, the service will create a new deal and add it to the proposal. Validation will follow AddOrderDealsRequest. 2. Update existing deal in the proposal If a deal in this list already exist in the proposal, the service will update that existing deal to this new deal in the request. Validation will follow UpdateOrderDealsRequest. 3. Delete deals from the proposal (just need the id) If a existing deal in the proposal is not present in this list, the service will delete that deal from the proposal. Validation will follow DeleteOrderDealsRequest.',
            ),
          ),
        ),
        proposal: v.optional(ProposalSchema),
        proposalRevisionNumber: v.optional(
          v.pipe(v.string(), v.description('The last known revision number for the proposal.')),
        ),
        updateAction: v.optional(
          v.pipe(v.string(), v.description('Indicates an optional action to take on the proposal')),
        ),
      }),
    )
    .output(EditAllOrderDealsResponseSchema),
  getProposalsProposalIdNotes: oc
    .route({
      method: 'GET',
      path: '/proposals/{proposalId}/notes',
      tags: ['marketplacenotes'],
      description: 'Get all the notes associated with a proposal',
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        proposalId: v.string(),
        alt: v.optional(v.literal('json')),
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
        userIp: v.optional(v.string()),
        pqlQuery: v.optional(v.string()),
      }),
    )
    .output(GetOrderNotesResponseSchema),
  postProposalsProposalIdNotesInsert: oc
    .route({
      method: 'POST',
      path: '/proposals/{proposalId}/notes/insert',
      tags: ['marketplacenotes'],
      description: 'Add notes to the proposal',
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        proposalId: v.string(),
        alt: v.optional(v.literal('json')),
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
        userIp: v.optional(v.string()),
        notes: v.optional(
          v.pipe(v.array(MarketplaceNoteSchema), v.description('The list of notes to add.')),
        ),
      }),
    )
    .output(AddOrderNotesResponseSchema),
  postProposalsProposalIdSetupcomplete: oc
    .route({
      method: 'POST',
      path: '/proposals/{proposalId}/setupcomplete',
      tags: ['proposals'],
      description: 'Update the given proposal to indicate that setup has been completed.',
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        proposalId: v.string(),
        alt: v.optional(v.literal('json')),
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
        userIp: v.optional(v.string()),
      }),
    ),
  putProposalsProposalIdRevisionNumberUpdateAction: oc
    .route({
      method: 'PUT',
      path: '/proposals/{proposalId}/{revisionNumber}/{updateAction}',
      tags: ['proposals'],
      description: 'Update the given proposal',
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        proposalId: v.string(),
        revisionNumber: v.string(),
        updateAction: v.picklist([
          'accept',
          'cancel',
          'propose',
          'proposeAndAccept',
          'unknownAction',
          'updateNonTerms',
        ]),
        alt: v.optional(v.literal('json')),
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
        userIp: v.optional(v.string()),
        billedBuyer: v.optional(BuyerSchema),
        buyer: v.optional(BuyerSchema),
        buyerContacts: v.optional(
          v.pipe(
            v.array(ContactInformationSchema),
            v.description('Optional contact information of the buyer. (seller-readonly)'),
          ),
        ),
        buyerPrivateData: v.optional(PrivateDataSchema),
        dbmAdvertiserIds: v.optional(
          v.pipe(
            v.array(v.string()),
            v.description('IDs of DBM advertisers permission to this proposal.'),
          ),
        ),
        hasBuyerSignedOff: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'When an proposal is in an accepted state, indicates whether the buyer has signed off. Once both sides have signed off on a deal, the proposal can be finalized by the seller. (seller-readonly)',
            ),
          ),
        ),
        hasSellerSignedOff: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'When an proposal is in an accepted state, indicates whether the buyer has signed off Once both sides have signed off on a deal, the proposal can be finalized by the seller. (buyer-readonly)',
            ),
          ),
        ),
        inventorySource: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'What exchange will provide this inventory (readonly, except on create).',
            ),
          ),
        ),
        isRenegotiating: v.optional(
          v.pipe(
            v.boolean(),
            v.description('True if the proposal is being renegotiated (readonly).'),
          ),
        ),
        isSetupComplete: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'True, if the buyside inventory setup is complete for this proposal. (readonly, except via OrderSetupCompleted action) Deprecated in favor of deal level setup complete flag.',
            ),
          ),
        ),
        kind: v.optional(
          v.pipe(
            v.optional(v.string(), 'adexchangebuyer#proposal'),
            v.description(
              'Identifies what kind of resource this is. Value: the fixed string "adexchangebuyer#proposal".',
            ),
          ),
        ),
        labels: v.optional(
          v.pipe(
            v.array(MarketplaceLabelSchema),
            v.description('List of labels associated with the proposal. (readonly)'),
          ),
        ),
        lastUpdaterOrCommentorRole: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The role of the last user that either updated the proposal or left a comment. (readonly)',
            ),
          ),
        ),
        name: v.optional(
          v.pipe(v.string(), v.description('The name for the proposal (updatable)')),
        ),
        negotiationId: v.optional(
          v.pipe(
            v.string(),
            v.description('Optional negotiation id if this proposal is a preferred deal proposal.'),
          ),
        ),
        originatorRole: v.optional(
          v.pipe(
            v.string(),
            v.description('Indicates whether the buyer/seller created the proposal.(readonly)'),
          ),
        ),
        privateAuctionId: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Optional private auction id if this proposal is a private auction proposal.',
            ),
          ),
        ),
        proposalState: v.optional(
          v.pipe(v.string(), v.description('The current state of the proposal. (readonly)')),
        ),
        revisionTimeMs: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The time (ms since epoch) when the proposal was last revised (readonly).',
            ),
          ),
        ),
        seller: v.optional(SellerSchema),
        sellerContacts: v.optional(
          v.pipe(
            v.array(ContactInformationSchema),
            v.description('Optional contact information of the seller (buyer-readonly).'),
          ),
        ),
      }),
    )
    .output(ProposalSchema),
  patchProposalsProposalIdRevisionNumberUpdateAction: oc
    .route({
      method: 'PATCH',
      path: '/proposals/{proposalId}/{revisionNumber}/{updateAction}',
      tags: ['proposals'],
      description: 'Update the given proposal. This method supports patch semantics.',
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        proposalId: v.string(),
        revisionNumber: v.string(),
        updateAction: v.picklist([
          'accept',
          'cancel',
          'propose',
          'proposeAndAccept',
          'unknownAction',
          'updateNonTerms',
        ]),
        alt: v.optional(v.literal('json')),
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
        userIp: v.optional(v.string()),
        billedBuyer: v.optional(BuyerSchema),
        buyer: v.optional(BuyerSchema),
        buyerContacts: v.optional(
          v.pipe(
            v.array(ContactInformationSchema),
            v.description('Optional contact information of the buyer. (seller-readonly)'),
          ),
        ),
        buyerPrivateData: v.optional(PrivateDataSchema),
        dbmAdvertiserIds: v.optional(
          v.pipe(
            v.array(v.string()),
            v.description('IDs of DBM advertisers permission to this proposal.'),
          ),
        ),
        hasBuyerSignedOff: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'When an proposal is in an accepted state, indicates whether the buyer has signed off. Once both sides have signed off on a deal, the proposal can be finalized by the seller. (seller-readonly)',
            ),
          ),
        ),
        hasSellerSignedOff: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'When an proposal is in an accepted state, indicates whether the buyer has signed off Once both sides have signed off on a deal, the proposal can be finalized by the seller. (buyer-readonly)',
            ),
          ),
        ),
        inventorySource: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'What exchange will provide this inventory (readonly, except on create).',
            ),
          ),
        ),
        isRenegotiating: v.optional(
          v.pipe(
            v.boolean(),
            v.description('True if the proposal is being renegotiated (readonly).'),
          ),
        ),
        isSetupComplete: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'True, if the buyside inventory setup is complete for this proposal. (readonly, except via OrderSetupCompleted action) Deprecated in favor of deal level setup complete flag.',
            ),
          ),
        ),
        kind: v.optional(
          v.pipe(
            v.optional(v.string(), 'adexchangebuyer#proposal'),
            v.description(
              'Identifies what kind of resource this is. Value: the fixed string "adexchangebuyer#proposal".',
            ),
          ),
        ),
        labels: v.optional(
          v.pipe(
            v.array(MarketplaceLabelSchema),
            v.description('List of labels associated with the proposal. (readonly)'),
          ),
        ),
        lastUpdaterOrCommentorRole: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The role of the last user that either updated the proposal or left a comment. (readonly)',
            ),
          ),
        ),
        name: v.optional(
          v.pipe(v.string(), v.description('The name for the proposal (updatable)')),
        ),
        negotiationId: v.optional(
          v.pipe(
            v.string(),
            v.description('Optional negotiation id if this proposal is a preferred deal proposal.'),
          ),
        ),
        originatorRole: v.optional(
          v.pipe(
            v.string(),
            v.description('Indicates whether the buyer/seller created the proposal.(readonly)'),
          ),
        ),
        privateAuctionId: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Optional private auction id if this proposal is a private auction proposal.',
            ),
          ),
        ),
        proposalState: v.optional(
          v.pipe(v.string(), v.description('The current state of the proposal. (readonly)')),
        ),
        revisionTimeMs: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The time (ms since epoch) when the proposal was last revised (readonly).',
            ),
          ),
        ),
        seller: v.optional(SellerSchema),
        sellerContacts: v.optional(
          v.pipe(
            v.array(ContactInformationSchema),
            v.description('Optional contact information of the seller (buyer-readonly).'),
          ),
        ),
      }),
    )
    .output(ProposalSchema),
  getPublisherAccountIdProfiles: oc
    .route({
      method: 'GET',
      path: '/publisher/{accountId}/profiles',
      tags: ['pubprofiles'],
      description: 'Gets the requested publisher profile(s) by publisher accountId.',
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        accountId: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        alt: v.optional(v.literal('json')),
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
        userIp: v.optional(v.string()),
      }),
    )
    .output(GetPublisherProfilesByAccountIdResponseSchema),
}
