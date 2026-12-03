import { oc } from '@orpc/contract'
import { type } from 'arktype'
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
      type({
        'alt?': type("'json'"),
        'fields?': type('string'),
        'key?': type('string'),
        'oauth_token?': type('string'),
        'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'quotaUser?': type('string'),
        'userIp?': type('string'),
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
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'alt?': type("'json'"),
        'fields?': type('string'),
        'key?': type('string'),
        'oauth_token?': type('string'),
        'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'quotaUser?': type('string'),
        'userIp?': type('string'),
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
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'alt?': type("'json'"),
        'fields?': type('string'),
        'key?': type('string'),
        'oauth_token?': type('string'),
        'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'quotaUser?': type('string'),
        'userIp?': type('string'),
        'confirmUnsafeAccountChange?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
        'applyPretargetingToNonGuaranteedDeals?': type('boolean').describe(
          'When this is false, bid requests that include a deal ID for a private auction or preferred deal are always sent to your bidder. When true, all active pretargeting configs will be applied to private auctions and preferred deals. Programmatic Guaranteed deals (when enabled) are always sent to your bidder.',
        ),
        'bidderLocation?': type(
          type({
            'bidProtocol?': type('string').describe(
              'The protocol that the bidder endpoint is using. OpenRTB protocols with prefix PROTOCOL_OPENRTB_PROTOBUF use proto buffer, otherwise use JSON.  Allowed values:  \n- PROTOCOL_ADX \n- PROTOCOL_OPENRTB_2_2 \n- PROTOCOL_OPENRTB_2_3 \n- PROTOCOL_OPENRTB_2_4 \n- PROTOCOL_OPENRTB_2_5 \n- PROTOCOL_OPENRTB_PROTOBUF_2_3 \n- PROTOCOL_OPENRTB_PROTOBUF_2_4 \n- PROTOCOL_OPENRTB_PROTOBUF_2_5',
            ),
            'maximumQps?': type(
              'number.integer >= -2147483648 & number.integer <= 2147483647',
            ).describe('The maximum queries per second the Ad Exchange will send.'),
            'region?': type('string').describe(
              'The geographical region the Ad Exchange should send requests from. Only used by some quota systems, but always setting the value is recommended. Allowed values:  \n- ASIA \n- EUROPE \n- US_EAST \n- US_WEST',
            ),
            'url?': type('string').describe(
              'The URL to which the Ad Exchange will send bid requests.',
            ),
          }),
        )
          .array()
          .describe('Your bidder locations that have distinct URLs.'),
        'cookieMatchingNid?': type('string').describe(
          'The nid parameter value used in cookie match requests. Please contact your technical account manager if you need to change this.',
        ),
        'cookieMatchingUrl?': type('string').describe(
          'The base URL used in cookie match requests.',
        ),
        'kind?': type('string').describe('Resource type.'),
        'maximumActiveCreatives?': type(
          'number.integer >= -2147483648 & number.integer <= 2147483647',
        ).describe(
          'The maximum number of active creatives that an account can have, where a creative is active if it was inserted or bid with in the last 30 days. Please contact your technical account manager if you need to change this.',
        ),
        'maximumTotalQps?': type(
          'number.integer >= -2147483648 & number.integer <= 2147483647',
        ).describe(
          'The sum of all bidderLocation.maximumQps values cannot exceed this. Please contact your technical account manager if you need to change this.',
        ),
        'numberActiveCreatives?': type(
          'number.integer >= -2147483648 & number.integer <= 2147483647',
        ).describe(
          'The number of creatives that this account inserted or bid with in the last 30 days.',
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
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'alt?': type("'json'"),
        'fields?': type('string'),
        'key?': type('string'),
        'oauth_token?': type('string'),
        'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'quotaUser?': type('string'),
        'userIp?': type('string'),
        'confirmUnsafeAccountChange?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
        'applyPretargetingToNonGuaranteedDeals?': type('boolean').describe(
          'When this is false, bid requests that include a deal ID for a private auction or preferred deal are always sent to your bidder. When true, all active pretargeting configs will be applied to private auctions and preferred deals. Programmatic Guaranteed deals (when enabled) are always sent to your bidder.',
        ),
        'bidderLocation?': type(
          type({
            'bidProtocol?': type('string').describe(
              'The protocol that the bidder endpoint is using. OpenRTB protocols with prefix PROTOCOL_OPENRTB_PROTOBUF use proto buffer, otherwise use JSON.  Allowed values:  \n- PROTOCOL_ADX \n- PROTOCOL_OPENRTB_2_2 \n- PROTOCOL_OPENRTB_2_3 \n- PROTOCOL_OPENRTB_2_4 \n- PROTOCOL_OPENRTB_2_5 \n- PROTOCOL_OPENRTB_PROTOBUF_2_3 \n- PROTOCOL_OPENRTB_PROTOBUF_2_4 \n- PROTOCOL_OPENRTB_PROTOBUF_2_5',
            ),
            'maximumQps?': type(
              'number.integer >= -2147483648 & number.integer <= 2147483647',
            ).describe('The maximum queries per second the Ad Exchange will send.'),
            'region?': type('string').describe(
              'The geographical region the Ad Exchange should send requests from. Only used by some quota systems, but always setting the value is recommended. Allowed values:  \n- ASIA \n- EUROPE \n- US_EAST \n- US_WEST',
            ),
            'url?': type('string').describe(
              'The URL to which the Ad Exchange will send bid requests.',
            ),
          }),
        )
          .array()
          .describe('Your bidder locations that have distinct URLs.'),
        'cookieMatchingNid?': type('string').describe(
          'The nid parameter value used in cookie match requests. Please contact your technical account manager if you need to change this.',
        ),
        'cookieMatchingUrl?': type('string').describe(
          'The base URL used in cookie match requests.',
        ),
        'kind?': type('string').describe('Resource type.'),
        'maximumActiveCreatives?': type(
          'number.integer >= -2147483648 & number.integer <= 2147483647',
        ).describe(
          'The maximum number of active creatives that an account can have, where a creative is active if it was inserted or bid with in the last 30 days. Please contact your technical account manager if you need to change this.',
        ),
        'maximumTotalQps?': type(
          'number.integer >= -2147483648 & number.integer <= 2147483647',
        ).describe(
          'The sum of all bidderLocation.maximumQps values cannot exceed this. Please contact your technical account manager if you need to change this.',
        ),
        'numberActiveCreatives?': type(
          'number.integer >= -2147483648 & number.integer <= 2147483647',
        ).describe(
          'The number of creatives that this account inserted or bid with in the last 30 days.',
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
      type({
        'alt?': type("'json'"),
        'fields?': type('string'),
        'key?': type('string'),
        'oauth_token?': type('string'),
        'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'quotaUser?': type('string'),
        'userIp?': type('string'),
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
      type({
        accountId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'alt?': type("'json'"),
        'fields?': type('string'),
        'key?': type('string'),
        'oauth_token?': type('string'),
        'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'quotaUser?': type('string'),
        'userIp?': type('string'),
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
      type({
        accountId: type('string'),
        billingId: type('string'),
        'alt?': type("'json'"),
        'fields?': type('string'),
        'key?': type('string'),
        'oauth_token?': type('string'),
        'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'quotaUser?': type('string'),
        'userIp?': type('string'),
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
      type({
        accountId: type('string'),
        billingId: type('string'),
        'alt?': type("'json'"),
        'fields?': type('string'),
        'key?': type('string'),
        'oauth_token?': type('string'),
        'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'quotaUser?': type('string'),
        'userIp?': type('string'),
        'budgetAmount?': type('string').describe(
          'The daily budget amount in unit amount of the account currency to apply for the billingId provided. This is required for update requests.',
        ),
        'currencyCode?': type('string').describe(
          'The currency code for the buyer. This cannot be altered here.',
        ),
        'id?': type('string').describe('The unique id that describes this item.'),
        'kind?': type('string').describe(
          'The kind of the resource, i.e. "adexchangebuyer#budget".',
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
      type({
        accountId: type('string'),
        billingId: type('string'),
        'alt?': type("'json'"),
        'fields?': type('string'),
        'key?': type('string'),
        'oauth_token?': type('string'),
        'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'quotaUser?': type('string'),
        'userIp?': type('string'),
        'budgetAmount?': type('string').describe(
          'The daily budget amount in unit amount of the account currency to apply for the billingId provided. This is required for update requests.',
        ),
        'currencyCode?': type('string').describe(
          'The currency code for the buyer. This cannot be altered here.',
        ),
        'id?': type('string').describe('The unique id that describes this item.'),
        'kind?': type('string').describe(
          'The kind of the resource, i.e. "adexchangebuyer#budget".',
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
      type({
        'alt?': type("'json'"),
        'fields?': type('string'),
        'key?': type('string'),
        'oauth_token?': type('string'),
        'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'quotaUser?': type('string'),
        'userIp?': type('string'),
        'accountId?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            type('string').pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
              return Number.isSafeInteger(value) ? value : ctx.error('an integer')
            }),
          ).array(),
        ),
        'buyerCreativeId?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'dealsStatusFilter?': type(
          "'approved' | 'conditionally_approved' | 'disapproved' | 'not_checked'",
        ),
        'maxResults?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 1000'),
        'openAuctionStatusFilter?': type(
          "'approved' | 'conditionally_approved' | 'disapproved' | 'not_checked'",
        ),
        'pageToken?': type('string'),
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
      type({
        'alt?': type("'json'"),
        'fields?': type('string'),
        'key?': type('string'),
        'oauth_token?': type('string'),
        'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'quotaUser?': type('string'),
        'userIp?': type('string'),
        'HTMLSnippet?': type('string').describe(
          'The HTML snippet that displays the ad when inserted in the web page. If set, videoURL, videoVastXML, and nativeAd should not be set.',
        ),
        'accountId?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
          'Account id.',
        ),
        'adChoicesDestinationUrl?': type('string').describe(
          'The link to the Ad Preferences page. This is only supported for native ads.',
        ),
        'adTechnologyProviders?': type({
          'detectedProviderIds?': type('string[]').describe(
            'The detected ad technology provider IDs for this creative. See https://storage.googleapis.com/adx-rtb-dictionaries/providers.csv for mapping of provider ID to provided name, a privacy policy URL, and a list of domains which can be attributed to the provider. If this creative contains provider IDs that are outside of those listed in the `BidRequest.adslot.consented_providers_settings.consented_providers` field on the  Authorized Buyers Real-Time Bidding protocol or the `BidRequest.user.ext.consented_providers_settings.consented_providers` field on the OpenRTB protocol, a bid submitted for a European Economic Area (EEA) user with this creative is not compliant with the GDPR policies as mentioned in the "Third-party Ad Technology Vendors" section of Authorized Buyers Program Guidelines.',
          ),
          'hasUnidentifiedProvider?': type('boolean').describe(
            'Whether the creative contains an unidentified ad technology provider. If true, a bid submitted for a European Economic Area (EEA) user with this creative is not compliant with the GDPR policies as mentioned in the "Third-party Ad Technology Vendors" section of Authorized Buyers Program Guidelines.',
          ),
        }),
        'advertiserId?': type('string[]').describe(
          'Detected advertiser id, if any. Read-only. This field should not be set in requests.',
        ),
        'advertiserName?': type('string').describe(
          'The name of the company being advertised in the creative. A list of advertisers is provided in the advertisers.txt file.',
        ),
        'agencyId?': type('string').describe('The agency id for this creative.'),
        'apiUploadTimestamp?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe(
          'The last upload timestamp of this creative if it was uploaded via API. Read-only. The value of this field is generated, and will be ignored for uploads. (formatted RFC 3339 timestamp).',
        ),
        'attribute?': type('number.integer >= -2147483648 & number.integer <= 2147483647')
          .array()
          .describe(
            'List of buyer selectable attributes for the ads that may be shown from this snippet. Each attribute is represented by an integer as defined in  buyer-declarable-creative-attributes.txt.',
          ),
        'buyerCreativeId?': type('string').describe(
          'A buyer-specific id identifying the creative in this ad.',
        ),
        'clickThroughUrl?': type('string[]').describe(
          'The set of destination urls for the snippet.',
        ),
        'corrections?': type(
          type({
            'contexts?': type(
              type({
                'auctionType?': type('string[]').describe(
                  'Only set when contextType=AUCTION_TYPE. Represents the auction types this correction applies to.',
                ),
                'contextType?': type('string').describe(
                  'The type of context (e.g., location, platform, auction type, SSL-ness).',
                ),
                'geoCriteriaId?': type(
                  'number.integer >= -2147483648 & number.integer <= 2147483647',
                )
                  .array()
                  .describe(
                    'Only set when contextType=LOCATION. Represents the geo criterias this correction applies to.',
                  ),
                'platform?': type('string[]').describe(
                  'Only set when contextType=PLATFORM. Represents the platforms this correction applies to.',
                ),
              }),
            )
              .array()
              .describe('All known serving contexts containing serving status information.'),
            'details?': type('string[]').describe('Additional details about the correction.'),
            'reason?': type('string').describe(
              'The type of correction that was applied to the creative.',
            ),
          }),
        )
          .array()
          .describe(
            'Shows any corrections that were applied to this creative. Read-only. This field should not be set in requests.',
          ),
        'creativeStatusIdentityType?': type('string').describe(
          'Creative status identity type that the creative item applies to. Ad Exchange real-time bidding is migrating to the sizeless creative verification. Originally, Ad Exchange assigned creative verification status to a unique combination of a buyer creative ID and creative dimensions. Post-migration, a single verification status will be assigned at the buyer creative ID level. This field allows to distinguish whether a given creative status applies to a unique combination of a buyer creative ID and creative dimensions, or to a buyer creative ID as a whole.',
        ),
        'dealsStatus?': type('string').describe(
          'Top-level deals status. Read-only. This field should not be set in requests. If disapproved, an entry for auctionType=DIRECT_DEALS (or ALL) in servingRestrictions will also exist. Note that this may be nuanced with other contextual restrictions, in which case it may be preferable to read from servingRestrictions directly.',
        ),
        'detectedDomains?': type('string[]').describe(
          'Detected domains for this creative. Read-only. This field should not be set in requests.',
        ),
        'filteringReasons?': type({
          'date?': type('string').describe(
            'The date in ISO 8601 format for the data. The data is collected from 00:00:00 to 23:59:59 in PST.',
          ),
          'reasons?': type(
            type({
              'filteringCount?': type('string').describe(
                'The number of times the creative was filtered for the status. The count is aggregated across all publishers on the exchange.',
              ),
              'filteringStatus?': type(
                'number.integer >= -2147483648 & number.integer <= 2147483647',
              ).describe('The filtering status code as defined in  creative-status-codes.txt.'),
            }),
          )
            .array()
            .describe('The filtering reasons.'),
        }).describe(
          'The filtering reasons for the creative. Read-only. This field should not be set in requests.',
        ),
        'height?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
          'Ad height.',
        ),
        'impressionTrackingUrl?': type('string[]').describe(
          'The set of urls to be called to record an impression.',
        ),
        'kind?': type('string').describe('Resource type.'),
        'languages?': type('string[]').describe(
          'Detected languages for this creative. Read-only. This field should not be set in requests.',
        ),
        'nativeAd?': type({
          'advertiser?': 'string',
          'appIcon?': type({
            'height?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
            'url?': 'string',
            'width?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
          }).describe('The app icon, for app download ads.'),
          'body?': type('string').describe('A long description of the ad.'),
          'callToAction?': type('string').describe(
            'A label for the button that the user is supposed to click.',
          ),
          'clickLinkUrl?': type('string').describe(
            'The URL that the browser/SDK will load when the user clicks the ad.',
          ),
          'clickTrackingUrl?': type('string').describe('The URL to use for click tracking.'),
          'headline?': type('string').describe('A short title for the ad.'),
          'image?': type({
            'height?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
            'url?': 'string',
            'width?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
          }).describe('A large image.'),
          'impressionTrackingUrl?': type('string[]').describe(
            'The URLs are called when the impression is rendered.',
          ),
          'logo?': type({
            'height?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
            'url?': 'string',
            'width?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
          }).describe('A smaller image, for the advertiser logo.'),
          'price?': type('string').describe(
            'The price of the promoted app including the currency info.',
          ),
          'starRating?': type('number').describe(
            'The app rating in the app store. Must be in the range [0-5].',
          ),
          'videoURL?': type('string').describe(
            'The URL of the XML VAST for a native ad. Note this is a separate field from resource.video_url.',
          ),
        }).describe(
          'If nativeAd is set, HTMLSnippet, videoVastXML, and the videoURL outside of nativeAd should not be set. (The videoURL inside nativeAd can be set.)',
        ),
        'openAuctionStatus?': type('string').describe(
          'Top-level open auction status. Read-only. This field should not be set in requests. If disapproved, an entry for auctionType=OPEN_AUCTION (or ALL) in servingRestrictions will also exist. Note that this may be nuanced with other contextual restrictions, in which case it may be preferable to read from ServingRestrictions directly.',
        ),
        'productCategories?': type('number.integer >= -2147483648 & number.integer <= 2147483647')
          .array()
          .describe(
            'Detected product categories, if any. Each category is represented by an integer as defined in  ad-product-categories.txt. Read-only. This field should not be set in requests.',
          ),
        'restrictedCategories?': type(
          'number.integer >= -2147483648 & number.integer <= 2147483647',
        )
          .array()
          .describe(
            'All restricted categories for the ads that may be shown from this snippet. Each category is represented by an integer as defined in the  ad-restricted-categories.txt.',
          ),
        'sensitiveCategories?': type('number.integer >= -2147483648 & number.integer <= 2147483647')
          .array()
          .describe(
            'Detected sensitive categories, if any. Each category is represented by an integer as defined in  ad-sensitive-categories.txt. Read-only. This field should not be set in requests.',
          ),
        'servingRestrictions?': type(
          type({
            'contexts?': type(
              type({
                'auctionType?': type('string[]').describe(
                  'Only set when contextType=AUCTION_TYPE. Represents the auction types this restriction applies to.',
                ),
                'contextType?': type('string').describe(
                  'The type of context (e.g., location, platform, auction type, SSL-ness).',
                ),
                'geoCriteriaId?': type(
                  'number.integer >= -2147483648 & number.integer <= 2147483647',
                )
                  .array()
                  .describe(
                    'Only set when contextType=LOCATION. Represents the geo criterias this restriction applies to. Impressions are considered to match a context if either the user location or publisher location matches a given geoCriteriaId.',
                  ),
                'platform?': type('string[]').describe(
                  'Only set when contextType=PLATFORM. Represents the platforms this restriction applies to.',
                ),
              }),
            )
              .array()
              .describe('All known contexts/restrictions.'),
            'disapprovalReasons?': type(
              type({
                'details?': type('string[]').describe(
                  'Additional details about the reason for disapproval.',
                ),
                'reason?': type('string').describe('The categorized reason for disapproval.'),
              }),
            )
              .array()
              .describe(
                'The reasons for disapproval within this restriction, if any. Note that not all disapproval reasons may be categorized, so it is possible for the creative to have a status of DISAPPROVED or CONDITIONALLY_APPROVED with an empty list for disapproval_reasons. In this case, please reach out to your TAM to help debug the issue.',
              ),
            'reason?': type('string').describe(
              'Why the creative is ineligible to serve in this context (e.g., it has been explicitly disapproved or is pending review).',
            ),
          }),
        )
          .array()
          .describe(
            'The granular status of this ad in specific contexts. A context here relates to where something ultimately serves (for example, a physical location, a platform, an HTTPS vs HTTP request, or the type of auction). Read-only. This field should not be set in requests. See the examples in the Creatives guide for more details.',
          ),
        'vendorType?': type('number.integer >= -2147483648 & number.integer <= 2147483647')
          .array()
          .describe(
            'List of vendor types for the ads that may be shown from this snippet. Each vendor type is represented by an integer as defined in vendors.txt.',
          ),
        'version?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
          'The version for this creative. Read-only. This field should not be set in requests.',
        ),
        'videoURL?': type('string').describe(
          'The URL to fetch a video ad. If set, HTMLSnippet, videoVastXML, and nativeAd should not be set. Note, this is different from resource.native_ad.video_url above.',
        ),
        'videoVastXML?': type('string').describe(
          'The contents of a VAST document for a video ad. This document should conform to the VAST 2.0 or 3.0 standard. If set, HTMLSnippet, videoURL, and nativeAd and should not be set.',
        ),
        'width?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
          'Ad width.',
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
      type({
        accountId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        buyerCreativeId: type('string'),
        'alt?': type("'json'"),
        'fields?': type('string'),
        'key?': type('string'),
        'oauth_token?': type('string'),
        'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'quotaUser?': type('string'),
        'userIp?': type('string'),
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
      type({
        accountId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        buyerCreativeId: type('string'),
        dealId: type('string'),
        'alt?': type("'json'"),
        'fields?': type('string'),
        'key?': type('string'),
        'oauth_token?': type('string'),
        'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'quotaUser?': type('string'),
        'userIp?': type('string'),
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
      type({
        accountId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        buyerCreativeId: type('string'),
        'alt?': type("'json'"),
        'fields?': type('string'),
        'key?': type('string'),
        'oauth_token?': type('string'),
        'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'quotaUser?': type('string'),
        'userIp?': type('string'),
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
      type({
        accountId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        buyerCreativeId: type('string'),
        dealId: type('string'),
        'alt?': type("'json'"),
        'fields?': type('string'),
        'key?': type('string'),
        'oauth_token?': type('string'),
        'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'quotaUser?': type('string'),
        'userIp?': type('string'),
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
      type({
        'alt?': type("'json'"),
        'fields?': type('string'),
        'key?': type('string'),
        'oauth_token?': type('string'),
        'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'quotaUser?': type('string'),
        'userIp?': type('string'),
        accountId: type('string'),
        endDateTime: type('string'),
        startDateTime: type('string'),
        'maxResults?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 1000'),
        'pageToken?': type('string'),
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
      type({
        accountId: type('string'),
        'alt?': type("'json'"),
        'fields?': type('string'),
        'key?': type('string'),
        'oauth_token?': type('string'),
        'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'quotaUser?': type('string'),
        'userIp?': type('string'),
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
      type({
        accountId: type('string'),
        'alt?': type("'json'"),
        'fields?': type('string'),
        'key?': type('string'),
        'oauth_token?': type('string'),
        'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'quotaUser?': type('string'),
        'userIp?': type('string'),
        'billingId?': type('string').describe(
          'The id for billing purposes, provided for reference. Leave this field blank for insert requests; the id will be generated automatically.',
        ),
        'configId?': type('string').describe(
          'The config id; generated automatically. Leave this field blank for insert requests.',
        ),
        'configName?': type('string').describe(
          'The name of the config. Must be unique. Required for all requests.',
        ),
        'creativeType?': type('string[]').describe(
          'List must contain exactly one of PRETARGETING_CREATIVE_TYPE_HTML or PRETARGETING_CREATIVE_TYPE_VIDEO.',
        ),
        'dimensions?': type(
          type({
            'height?': type('string').describe('Height in pixels.'),
            'width?': type('string').describe('Width in pixels.'),
          }),
        )
          .array()
          .describe(
            'Requests which allow one of these (width, height) pairs will match. All pairs must be supported ad dimensions.',
          ),
        'excludedContentLabels?': type('string[]').describe(
          'Requests with any of these content labels will not match. Values are from content-labels.txt in the downloadable files section.',
        ),
        'excludedGeoCriteriaIds?': type('string[]').describe(
          'Requests containing any of these geo criteria ids will not match.',
        ),
        'excludedPlacements?': type(
          type({
            'token?': type('string').describe(
              'The value of the placement. Interpretation depends on the placement type, e.g. URL for a site placement, channel name for a channel placement, app id for a mobile app placement.',
            ),
            'type?': type('string').describe('The type of the placement.'),
          }),
        )
          .array()
          .describe('Requests containing any of these placements will not match.'),
        'excludedUserLists?': type('string[]').describe(
          'Requests containing any of these users list ids will not match.',
        ),
        'excludedVerticals?': type('string[]').describe(
          'Requests containing any of these vertical ids will not match. Values are from the publisher-verticals.txt file in the downloadable files section.',
        ),
        'geoCriteriaIds?': type('string[]').describe(
          'Requests containing any of these geo criteria ids will match.',
        ),
        'isActive?': type('boolean').describe(
          'Whether this config is active. Required for all requests.',
        ),
        'kind?': type('string').describe(
          'The kind of the resource, i.e. "adexchangebuyer#pretargetingConfig".',
        ),
        'languages?': type('string[]').describe(
          'Request containing any of these language codes will match.',
        ),
        'maximumQps?': type('string').describe(
          'The maximum QPS allocated to this pretargeting configuration, used for pretargeting-level QPS limits. By default, this is not set, which indicates that there is no QPS limit at the configuration level (a global or account-level limit may still be imposed).',
        ),
        'minimumViewabilityDecile?': type(
          'number.integer >= -2147483648 & number.integer <= 2147483647',
        ).describe(
          'Requests where the predicted viewability is below the specified decile will not match. E.g. if the buyer sets this value to 5, requests from slots where the predicted viewability is below 50% will not match. If the predicted viewability is unknown this field will be ignored.',
        ),
        'mobileCarriers?': type('string[]').describe(
          'Requests containing any of these mobile carrier ids will match. Values are from mobile-carriers.csv in the downloadable files section.',
        ),
        'mobileDevices?': type('string[]').describe(
          'Requests containing any of these mobile device ids will match. Values are from mobile-devices.csv in the downloadable files section.',
        ),
        'mobileOperatingSystemVersions?': type('string[]').describe(
          'Requests containing any of these mobile operating system version ids will match. Values are from mobile-os.csv in the downloadable files section.',
        ),
        'placements?': type(
          type({
            'token?': type('string').describe(
              'The value of the placement. Interpretation depends on the placement type, e.g. URL for a site placement, channel name for a channel placement, app id for a mobile app placement.',
            ),
            'type?': type('string').describe('The type of the placement.'),
          }),
        )
          .array()
          .describe('Requests containing any of these placements will match.'),
        'platforms?': type('string[]').describe(
          'Requests matching any of these platforms will match. Possible values are PRETARGETING_PLATFORM_MOBILE, PRETARGETING_PLATFORM_DESKTOP, and PRETARGETING_PLATFORM_TABLET.',
        ),
        'supportedCreativeAttributes?': type('string[]').describe(
          'Creative attributes should be declared here if all creatives corresponding to this pretargeting configuration have that creative attribute. Values are from pretargetable-creative-attributes.txt in the downloadable files section.',
        ),
        'userIdentifierDataRequired?': type('string[]').describe(
          "Requests containing the specified type of user data will match. Possible values are HOSTED_MATCH_DATA, which means the request is cookie-targetable and has a match in the buyer's hosted match table, and COOKIE_OR_IDFA, which means the request has either a targetable cookie or an iOS IDFA.",
        ),
        'userLists?': type('string[]').describe(
          'Requests containing any of these user list ids will match.',
        ),
        'vendorTypes?': type('string[]').describe(
          'Requests that allow any of these vendor ids will match. Values are from vendors.txt in the downloadable files section.',
        ),
        'verticals?': type('string[]').describe(
          'Requests containing any of these vertical ids will match.',
        ),
        'videoPlayerSizes?': type(
          type({
            'aspectRatio?': type('string').describe(
              'The type of aspect ratio. Leave this field blank to match all aspect ratios.',
            ),
            'minHeight?': type('string').describe(
              'The minimum player height in pixels. Leave this field blank to match any player height.',
            ),
            'minWidth?': type('string').describe(
              'The minimum player width in pixels. Leave this field blank to match any player width.',
            ),
          }),
        )
          .array()
          .describe('Video requests satisfying any of these player size constraints will match.'),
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
      type({
        accountId: type('string'),
        configId: type('string'),
        'alt?': type("'json'"),
        'fields?': type('string'),
        'key?': type('string'),
        'oauth_token?': type('string'),
        'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'quotaUser?': type('string'),
        'userIp?': type('string'),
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
      type({
        accountId: type('string'),
        configId: type('string'),
        'alt?': type("'json'"),
        'fields?': type('string'),
        'key?': type('string'),
        'oauth_token?': type('string'),
        'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'quotaUser?': type('string'),
        'userIp?': type('string'),
        'billingId?': type('string').describe(
          'The id for billing purposes, provided for reference. Leave this field blank for insert requests; the id will be generated automatically.',
        ),
        'configName?': type('string').describe(
          'The name of the config. Must be unique. Required for all requests.',
        ),
        'creativeType?': type('string[]').describe(
          'List must contain exactly one of PRETARGETING_CREATIVE_TYPE_HTML or PRETARGETING_CREATIVE_TYPE_VIDEO.',
        ),
        'dimensions?': type(
          type({
            'height?': type('string').describe('Height in pixels.'),
            'width?': type('string').describe('Width in pixels.'),
          }),
        )
          .array()
          .describe(
            'Requests which allow one of these (width, height) pairs will match. All pairs must be supported ad dimensions.',
          ),
        'excludedContentLabels?': type('string[]').describe(
          'Requests with any of these content labels will not match. Values are from content-labels.txt in the downloadable files section.',
        ),
        'excludedGeoCriteriaIds?': type('string[]').describe(
          'Requests containing any of these geo criteria ids will not match.',
        ),
        'excludedPlacements?': type(
          type({
            'token?': type('string').describe(
              'The value of the placement. Interpretation depends on the placement type, e.g. URL for a site placement, channel name for a channel placement, app id for a mobile app placement.',
            ),
            'type?': type('string').describe('The type of the placement.'),
          }),
        )
          .array()
          .describe('Requests containing any of these placements will not match.'),
        'excludedUserLists?': type('string[]').describe(
          'Requests containing any of these users list ids will not match.',
        ),
        'excludedVerticals?': type('string[]').describe(
          'Requests containing any of these vertical ids will not match. Values are from the publisher-verticals.txt file in the downloadable files section.',
        ),
        'geoCriteriaIds?': type('string[]').describe(
          'Requests containing any of these geo criteria ids will match.',
        ),
        'isActive?': type('boolean').describe(
          'Whether this config is active. Required for all requests.',
        ),
        'kind?': type('string').describe(
          'The kind of the resource, i.e. "adexchangebuyer#pretargetingConfig".',
        ),
        'languages?': type('string[]').describe(
          'Request containing any of these language codes will match.',
        ),
        'maximumQps?': type('string').describe(
          'The maximum QPS allocated to this pretargeting configuration, used for pretargeting-level QPS limits. By default, this is not set, which indicates that there is no QPS limit at the configuration level (a global or account-level limit may still be imposed).',
        ),
        'minimumViewabilityDecile?': type(
          'number.integer >= -2147483648 & number.integer <= 2147483647',
        ).describe(
          'Requests where the predicted viewability is below the specified decile will not match. E.g. if the buyer sets this value to 5, requests from slots where the predicted viewability is below 50% will not match. If the predicted viewability is unknown this field will be ignored.',
        ),
        'mobileCarriers?': type('string[]').describe(
          'Requests containing any of these mobile carrier ids will match. Values are from mobile-carriers.csv in the downloadable files section.',
        ),
        'mobileDevices?': type('string[]').describe(
          'Requests containing any of these mobile device ids will match. Values are from mobile-devices.csv in the downloadable files section.',
        ),
        'mobileOperatingSystemVersions?': type('string[]').describe(
          'Requests containing any of these mobile operating system version ids will match. Values are from mobile-os.csv in the downloadable files section.',
        ),
        'placements?': type(
          type({
            'token?': type('string').describe(
              'The value of the placement. Interpretation depends on the placement type, e.g. URL for a site placement, channel name for a channel placement, app id for a mobile app placement.',
            ),
            'type?': type('string').describe('The type of the placement.'),
          }),
        )
          .array()
          .describe('Requests containing any of these placements will match.'),
        'platforms?': type('string[]').describe(
          'Requests matching any of these platforms will match. Possible values are PRETARGETING_PLATFORM_MOBILE, PRETARGETING_PLATFORM_DESKTOP, and PRETARGETING_PLATFORM_TABLET.',
        ),
        'supportedCreativeAttributes?': type('string[]').describe(
          'Creative attributes should be declared here if all creatives corresponding to this pretargeting configuration have that creative attribute. Values are from pretargetable-creative-attributes.txt in the downloadable files section.',
        ),
        'userIdentifierDataRequired?': type('string[]').describe(
          "Requests containing the specified type of user data will match. Possible values are HOSTED_MATCH_DATA, which means the request is cookie-targetable and has a match in the buyer's hosted match table, and COOKIE_OR_IDFA, which means the request has either a targetable cookie or an iOS IDFA.",
        ),
        'userLists?': type('string[]').describe(
          'Requests containing any of these user list ids will match.',
        ),
        'vendorTypes?': type('string[]').describe(
          'Requests that allow any of these vendor ids will match. Values are from vendors.txt in the downloadable files section.',
        ),
        'verticals?': type('string[]').describe(
          'Requests containing any of these vertical ids will match.',
        ),
        'videoPlayerSizes?': type(
          type({
            'aspectRatio?': type('string').describe(
              'The type of aspect ratio. Leave this field blank to match all aspect ratios.',
            ),
            'minHeight?': type('string').describe(
              'The minimum player height in pixels. Leave this field blank to match any player height.',
            ),
            'minWidth?': type('string').describe(
              'The minimum player width in pixels. Leave this field blank to match any player width.',
            ),
          }),
        )
          .array()
          .describe('Video requests satisfying any of these player size constraints will match.'),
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
      type({
        accountId: type('string'),
        configId: type('string'),
        'alt?': type("'json'"),
        'fields?': type('string'),
        'key?': type('string'),
        'oauth_token?': type('string'),
        'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'quotaUser?': type('string'),
        'userIp?': type('string'),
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
      type({
        accountId: type('string'),
        configId: type('string'),
        'alt?': type("'json'"),
        'fields?': type('string'),
        'key?': type('string'),
        'oauth_token?': type('string'),
        'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'quotaUser?': type('string'),
        'userIp?': type('string'),
        'billingId?': type('string').describe(
          'The id for billing purposes, provided for reference. Leave this field blank for insert requests; the id will be generated automatically.',
        ),
        'configName?': type('string').describe(
          'The name of the config. Must be unique. Required for all requests.',
        ),
        'creativeType?': type('string[]').describe(
          'List must contain exactly one of PRETARGETING_CREATIVE_TYPE_HTML or PRETARGETING_CREATIVE_TYPE_VIDEO.',
        ),
        'dimensions?': type(
          type({
            'height?': type('string').describe('Height in pixels.'),
            'width?': type('string').describe('Width in pixels.'),
          }),
        )
          .array()
          .describe(
            'Requests which allow one of these (width, height) pairs will match. All pairs must be supported ad dimensions.',
          ),
        'excludedContentLabels?': type('string[]').describe(
          'Requests with any of these content labels will not match. Values are from content-labels.txt in the downloadable files section.',
        ),
        'excludedGeoCriteriaIds?': type('string[]').describe(
          'Requests containing any of these geo criteria ids will not match.',
        ),
        'excludedPlacements?': type(
          type({
            'token?': type('string').describe(
              'The value of the placement. Interpretation depends on the placement type, e.g. URL for a site placement, channel name for a channel placement, app id for a mobile app placement.',
            ),
            'type?': type('string').describe('The type of the placement.'),
          }),
        )
          .array()
          .describe('Requests containing any of these placements will not match.'),
        'excludedUserLists?': type('string[]').describe(
          'Requests containing any of these users list ids will not match.',
        ),
        'excludedVerticals?': type('string[]').describe(
          'Requests containing any of these vertical ids will not match. Values are from the publisher-verticals.txt file in the downloadable files section.',
        ),
        'geoCriteriaIds?': type('string[]').describe(
          'Requests containing any of these geo criteria ids will match.',
        ),
        'isActive?': type('boolean').describe(
          'Whether this config is active. Required for all requests.',
        ),
        'kind?': type('string').describe(
          'The kind of the resource, i.e. "adexchangebuyer#pretargetingConfig".',
        ),
        'languages?': type('string[]').describe(
          'Request containing any of these language codes will match.',
        ),
        'maximumQps?': type('string').describe(
          'The maximum QPS allocated to this pretargeting configuration, used for pretargeting-level QPS limits. By default, this is not set, which indicates that there is no QPS limit at the configuration level (a global or account-level limit may still be imposed).',
        ),
        'minimumViewabilityDecile?': type(
          'number.integer >= -2147483648 & number.integer <= 2147483647',
        ).describe(
          'Requests where the predicted viewability is below the specified decile will not match. E.g. if the buyer sets this value to 5, requests from slots where the predicted viewability is below 50% will not match. If the predicted viewability is unknown this field will be ignored.',
        ),
        'mobileCarriers?': type('string[]').describe(
          'Requests containing any of these mobile carrier ids will match. Values are from mobile-carriers.csv in the downloadable files section.',
        ),
        'mobileDevices?': type('string[]').describe(
          'Requests containing any of these mobile device ids will match. Values are from mobile-devices.csv in the downloadable files section.',
        ),
        'mobileOperatingSystemVersions?': type('string[]').describe(
          'Requests containing any of these mobile operating system version ids will match. Values are from mobile-os.csv in the downloadable files section.',
        ),
        'placements?': type(
          type({
            'token?': type('string').describe(
              'The value of the placement. Interpretation depends on the placement type, e.g. URL for a site placement, channel name for a channel placement, app id for a mobile app placement.',
            ),
            'type?': type('string').describe('The type of the placement.'),
          }),
        )
          .array()
          .describe('Requests containing any of these placements will match.'),
        'platforms?': type('string[]').describe(
          'Requests matching any of these platforms will match. Possible values are PRETARGETING_PLATFORM_MOBILE, PRETARGETING_PLATFORM_DESKTOP, and PRETARGETING_PLATFORM_TABLET.',
        ),
        'supportedCreativeAttributes?': type('string[]').describe(
          'Creative attributes should be declared here if all creatives corresponding to this pretargeting configuration have that creative attribute. Values are from pretargetable-creative-attributes.txt in the downloadable files section.',
        ),
        'userIdentifierDataRequired?': type('string[]').describe(
          "Requests containing the specified type of user data will match. Possible values are HOSTED_MATCH_DATA, which means the request is cookie-targetable and has a match in the buyer's hosted match table, and COOKIE_OR_IDFA, which means the request has either a targetable cookie or an iOS IDFA.",
        ),
        'userLists?': type('string[]').describe(
          'Requests containing any of these user list ids will match.',
        ),
        'vendorTypes?': type('string[]').describe(
          'Requests that allow any of these vendor ids will match. Values are from vendors.txt in the downloadable files section.',
        ),
        'verticals?': type('string[]').describe(
          'Requests containing any of these vertical ids will match.',
        ),
        'videoPlayerSizes?': type(
          type({
            'aspectRatio?': type('string').describe(
              'The type of aspect ratio. Leave this field blank to match all aspect ratios.',
            ),
            'minHeight?': type('string').describe(
              'The minimum player height in pixels. Leave this field blank to match any player height.',
            ),
            'minWidth?': type('string').describe(
              'The minimum player width in pixels. Leave this field blank to match any player width.',
            ),
          }),
        )
          .array()
          .describe('Video requests satisfying any of these player size constraints will match.'),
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
      type({
        privateAuctionId: type('string'),
        'alt?': type("'json'"),
        'fields?': type('string'),
        'key?': type('string'),
        'oauth_token?': type('string'),
        'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'quotaUser?': type('string'),
        'userIp?': type('string'),
        'externalDealId?': type('string').describe('The externalDealId of the deal to be updated.'),
        'note?': MarketplaceNoteSchema,
        'proposalRevisionNumber?': type('string').describe(
          'The current revision number of the proposal to be updated.',
        ),
        'updateAction?': type('string').describe(
          'The proposed action on the private auction proposal.',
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
      type({
        'alt?': type("'json'"),
        'fields?': type('string'),
        'key?': type('string'),
        'oauth_token?': type('string'),
        'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'quotaUser?': type('string'),
        'userIp?': type('string'),
        'pqlQuery?': type('string'),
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
      type({
        productId: type('string'),
        'alt?': type("'json'"),
        'fields?': type('string'),
        'key?': type('string'),
        'oauth_token?': type('string'),
        'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'quotaUser?': type('string'),
        'userIp?': type('string'),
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
      type({
        'alt?': type("'json'"),
        'fields?': type('string'),
        'key?': type('string'),
        'oauth_token?': type('string'),
        'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'quotaUser?': type('string'),
        'userIp?': type('string'),
        'proposals?': type(ProposalSchema).array().describe('The list of proposals to create.'),
        'webPropertyCode?': type('string').describe(
          'Web property id of the seller creating these orders',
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
      type({
        'alt?': type("'json'"),
        'fields?': type('string'),
        'key?': type('string'),
        'oauth_token?': type('string'),
        'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'quotaUser?': type('string'),
        'userIp?': type('string'),
        'pqlQuery?': type('string'),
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
      type({
        proposalId: type('string'),
        'alt?': type("'json'"),
        'fields?': type('string'),
        'key?': type('string'),
        'oauth_token?': type('string'),
        'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'quotaUser?': type('string'),
        'userIp?': type('string'),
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
      type({
        proposalId: type('string'),
        'alt?': type("'json'"),
        'fields?': type('string'),
        'key?': type('string'),
        'oauth_token?': type('string'),
        'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'quotaUser?': type('string'),
        'userIp?': type('string'),
        'pqlQuery?': type('string'),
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
      type({
        proposalId: type('string'),
        'alt?': type("'json'"),
        'fields?': type('string'),
        'key?': type('string'),
        'oauth_token?': type('string'),
        'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'quotaUser?': type('string'),
        'userIp?': type('string'),
        'dealIds?': type('string[]').describe('List of deals to delete for a given proposal'),
        'proposalRevisionNumber?': type('string').describe(
          'The last known proposal revision number.',
        ),
        'updateAction?': type('string').describe(
          'Indicates an optional action to take on the proposal',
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
      type({
        proposalId: type('string'),
        'alt?': type("'json'"),
        'fields?': type('string'),
        'key?': type('string'),
        'oauth_token?': type('string'),
        'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'quotaUser?': type('string'),
        'userIp?': type('string'),
        'deals?': type(MarketplaceDealSchema).array().describe('The list of deals to add'),
        'proposalRevisionNumber?': type('string').describe(
          'The last known proposal revision number.',
        ),
        'updateAction?': type('string').describe(
          'Indicates an optional action to take on the proposal',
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
      type({
        proposalId: type('string'),
        'alt?': type("'json'"),
        'fields?': type('string'),
        'key?': type('string'),
        'oauth_token?': type('string'),
        'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'quotaUser?': type('string'),
        'userIp?': type('string'),
        'deals?': type(MarketplaceDealSchema)
          .array()
          .describe(
            'List of deals to edit. Service may perform 3 different operations based on comparison of deals in this list vs deals already persisted in database: 1. Add new deal to proposal If a deal in this list does not exist in the proposal, the service will create a new deal and add it to the proposal. Validation will follow AddOrderDealsRequest. 2. Update existing deal in the proposal If a deal in this list already exist in the proposal, the service will update that existing deal to this new deal in the request. Validation will follow UpdateOrderDealsRequest. 3. Delete deals from the proposal (just need the id) If a existing deal in the proposal is not present in this list, the service will delete that deal from the proposal. Validation will follow DeleteOrderDealsRequest.',
          ),
        'proposal?': ProposalSchema,
        'proposalRevisionNumber?': type('string').describe(
          'The last known revision number for the proposal.',
        ),
        'updateAction?': type('string').describe(
          'Indicates an optional action to take on the proposal',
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
      type({
        proposalId: type('string'),
        'alt?': type("'json'"),
        'fields?': type('string'),
        'key?': type('string'),
        'oauth_token?': type('string'),
        'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'quotaUser?': type('string'),
        'userIp?': type('string'),
        'pqlQuery?': type('string'),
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
      type({
        proposalId: type('string'),
        'alt?': type("'json'"),
        'fields?': type('string'),
        'key?': type('string'),
        'oauth_token?': type('string'),
        'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'quotaUser?': type('string'),
        'userIp?': type('string'),
        'notes?': type(MarketplaceNoteSchema).array().describe('The list of notes to add.'),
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
      type({
        proposalId: type('string'),
        'alt?': type("'json'"),
        'fields?': type('string'),
        'key?': type('string'),
        'oauth_token?': type('string'),
        'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'quotaUser?': type('string'),
        'userIp?': type('string'),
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
      type({
        proposalId: type('string'),
        revisionNumber: type('string'),
        updateAction: type(
          "'accept' | 'cancel' | 'propose' | 'proposeAndAccept' | 'unknownAction' | 'updateNonTerms'",
        ),
        'alt?': type("'json'"),
        'fields?': type('string'),
        'key?': type('string'),
        'oauth_token?': type('string'),
        'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'quotaUser?': type('string'),
        'userIp?': type('string'),
        'billedBuyer?': BuyerSchema,
        'buyer?': BuyerSchema,
        'buyerContacts?': type(ContactInformationSchema)
          .array()
          .describe('Optional contact information of the buyer. (seller-readonly)'),
        'buyerPrivateData?': PrivateDataSchema,
        'dbmAdvertiserIds?': type('string[]').describe(
          'IDs of DBM advertisers permission to this proposal.',
        ),
        'hasBuyerSignedOff?': type('boolean').describe(
          'When an proposal is in an accepted state, indicates whether the buyer has signed off. Once both sides have signed off on a deal, the proposal can be finalized by the seller. (seller-readonly)',
        ),
        'hasSellerSignedOff?': type('boolean').describe(
          'When an proposal is in an accepted state, indicates whether the buyer has signed off Once both sides have signed off on a deal, the proposal can be finalized by the seller. (buyer-readonly)',
        ),
        'inventorySource?': type('string').describe(
          'What exchange will provide this inventory (readonly, except on create).',
        ),
        'isRenegotiating?': type('boolean').describe(
          'True if the proposal is being renegotiated (readonly).',
        ),
        'isSetupComplete?': type('boolean').describe(
          'True, if the buyside inventory setup is complete for this proposal. (readonly, except via OrderSetupCompleted action) Deprecated in favor of deal level setup complete flag.',
        ),
        'kind?': type('string').describe(
          'Identifies what kind of resource this is. Value: the fixed string "adexchangebuyer#proposal".',
        ),
        'labels?': type(MarketplaceLabelSchema)
          .array()
          .describe('List of labels associated with the proposal. (readonly)'),
        'lastUpdaterOrCommentorRole?': type('string').describe(
          'The role of the last user that either updated the proposal or left a comment. (readonly)',
        ),
        'name?': type('string').describe('The name for the proposal (updatable)'),
        'negotiationId?': type('string').describe(
          'Optional negotiation id if this proposal is a preferred deal proposal.',
        ),
        'originatorRole?': type('string').describe(
          'Indicates whether the buyer/seller created the proposal.(readonly)',
        ),
        'privateAuctionId?': type('string').describe(
          'Optional private auction id if this proposal is a private auction proposal.',
        ),
        'proposalState?': type('string').describe('The current state of the proposal. (readonly)'),
        'revisionTimeMs?': type('string').describe(
          'The time (ms since epoch) when the proposal was last revised (readonly).',
        ),
        'seller?': SellerSchema,
        'sellerContacts?': type(ContactInformationSchema)
          .array()
          .describe('Optional contact information of the seller (buyer-readonly).'),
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
      type({
        proposalId: type('string'),
        revisionNumber: type('string'),
        updateAction: type(
          "'accept' | 'cancel' | 'propose' | 'proposeAndAccept' | 'unknownAction' | 'updateNonTerms'",
        ),
        'alt?': type("'json'"),
        'fields?': type('string'),
        'key?': type('string'),
        'oauth_token?': type('string'),
        'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'quotaUser?': type('string'),
        'userIp?': type('string'),
        'billedBuyer?': BuyerSchema,
        'buyer?': BuyerSchema,
        'buyerContacts?': type(ContactInformationSchema)
          .array()
          .describe('Optional contact information of the buyer. (seller-readonly)'),
        'buyerPrivateData?': PrivateDataSchema,
        'dbmAdvertiserIds?': type('string[]').describe(
          'IDs of DBM advertisers permission to this proposal.',
        ),
        'hasBuyerSignedOff?': type('boolean').describe(
          'When an proposal is in an accepted state, indicates whether the buyer has signed off. Once both sides have signed off on a deal, the proposal can be finalized by the seller. (seller-readonly)',
        ),
        'hasSellerSignedOff?': type('boolean').describe(
          'When an proposal is in an accepted state, indicates whether the buyer has signed off Once both sides have signed off on a deal, the proposal can be finalized by the seller. (buyer-readonly)',
        ),
        'inventorySource?': type('string').describe(
          'What exchange will provide this inventory (readonly, except on create).',
        ),
        'isRenegotiating?': type('boolean').describe(
          'True if the proposal is being renegotiated (readonly).',
        ),
        'isSetupComplete?': type('boolean').describe(
          'True, if the buyside inventory setup is complete for this proposal. (readonly, except via OrderSetupCompleted action) Deprecated in favor of deal level setup complete flag.',
        ),
        'kind?': type('string').describe(
          'Identifies what kind of resource this is. Value: the fixed string "adexchangebuyer#proposal".',
        ),
        'labels?': type(MarketplaceLabelSchema)
          .array()
          .describe('List of labels associated with the proposal. (readonly)'),
        'lastUpdaterOrCommentorRole?': type('string').describe(
          'The role of the last user that either updated the proposal or left a comment. (readonly)',
        ),
        'name?': type('string').describe('The name for the proposal (updatable)'),
        'negotiationId?': type('string').describe(
          'Optional negotiation id if this proposal is a preferred deal proposal.',
        ),
        'originatorRole?': type('string').describe(
          'Indicates whether the buyer/seller created the proposal.(readonly)',
        ),
        'privateAuctionId?': type('string').describe(
          'Optional private auction id if this proposal is a private auction proposal.',
        ),
        'proposalState?': type('string').describe('The current state of the proposal. (readonly)'),
        'revisionTimeMs?': type('string').describe(
          'The time (ms since epoch) when the proposal was last revised (readonly).',
        ),
        'seller?': SellerSchema,
        'sellerContacts?': type(ContactInformationSchema)
          .array()
          .describe('Optional contact information of the seller (buyer-readonly).'),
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
      type({
        accountId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'alt?': type("'json'"),
        'fields?': type('string'),
        'key?': type('string'),
        'oauth_token?': type('string'),
        'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'quotaUser?': type('string'),
        'userIp?': type('string'),
      }),
    )
    .output(GetPublisherProfilesByAccountIdResponseSchema),
}
