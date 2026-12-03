import { oc } from '@orpc/contract'
import * as z from 'zod'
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
      z.object({
        alt: z.literal('json').exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        userIp: z.string().exactOptional(),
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
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        alt: z.literal('json').exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        userIp: z.string().exactOptional(),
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
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        alt: z.literal('json').exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        userIp: z.string().exactOptional(),
        confirmUnsafeAccountChange: z.stringbool().exactOptional(),
        applyPretargetingToNonGuaranteedDeals: z
          .boolean()
          .meta({
            description:
              'When this is false, bid requests that include a deal ID for a private auction or preferred deal are always sent to your bidder. When true, all active pretargeting configs will be applied to private auctions and preferred deals. Programmatic Guaranteed deals (when enabled) are always sent to your bidder.',
          })
          .exactOptional(),
        bidderLocation: z
          .array(
            z.object({
              bidProtocol: z
                .string()
                .meta({
                  description:
                    'The protocol that the bidder endpoint is using. OpenRTB protocols with prefix PROTOCOL_OPENRTB_PROTOBUF use proto buffer, otherwise use JSON.  Allowed values:  \n- PROTOCOL_ADX \n- PROTOCOL_OPENRTB_2_2 \n- PROTOCOL_OPENRTB_2_3 \n- PROTOCOL_OPENRTB_2_4 \n- PROTOCOL_OPENRTB_2_5 \n- PROTOCOL_OPENRTB_PROTOBUF_2_3 \n- PROTOCOL_OPENRTB_PROTOBUF_2_4 \n- PROTOCOL_OPENRTB_PROTOBUF_2_5',
                })
                .exactOptional(),
              maximumQps: z
                .int32()
                .meta({ description: 'The maximum queries per second the Ad Exchange will send.' })
                .exactOptional(),
              region: z
                .string()
                .meta({
                  description:
                    'The geographical region the Ad Exchange should send requests from. Only used by some quota systems, but always setting the value is recommended. Allowed values:  \n- ASIA \n- EUROPE \n- US_EAST \n- US_WEST',
                })
                .exactOptional(),
              url: z
                .string()
                .meta({ description: 'The URL to which the Ad Exchange will send bid requests.' })
                .exactOptional(),
            }),
          )
          .meta({ description: 'Your bidder locations that have distinct URLs.' })
          .exactOptional(),
        cookieMatchingNid: z
          .string()
          .meta({
            description:
              'The nid parameter value used in cookie match requests. Please contact your technical account manager if you need to change this.',
          })
          .exactOptional(),
        cookieMatchingUrl: z
          .string()
          .meta({ description: 'The base URL used in cookie match requests.' })
          .exactOptional(),
        kind: z
          .string()
          .default('adexchangebuyer#account')
          .meta({ description: 'Resource type.' })
          .exactOptional(),
        maximumActiveCreatives: z
          .int32()
          .meta({
            description:
              'The maximum number of active creatives that an account can have, where a creative is active if it was inserted or bid with in the last 30 days. Please contact your technical account manager if you need to change this.',
          })
          .exactOptional(),
        maximumTotalQps: z
          .int32()
          .meta({
            description:
              'The sum of all bidderLocation.maximumQps values cannot exceed this. Please contact your technical account manager if you need to change this.',
          })
          .exactOptional(),
        numberActiveCreatives: z
          .int32()
          .meta({
            description:
              'The number of creatives that this account inserted or bid with in the last 30 days.',
          })
          .exactOptional(),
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
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        alt: z.literal('json').exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        userIp: z.string().exactOptional(),
        confirmUnsafeAccountChange: z.stringbool().exactOptional(),
        applyPretargetingToNonGuaranteedDeals: z
          .boolean()
          .meta({
            description:
              'When this is false, bid requests that include a deal ID for a private auction or preferred deal are always sent to your bidder. When true, all active pretargeting configs will be applied to private auctions and preferred deals. Programmatic Guaranteed deals (when enabled) are always sent to your bidder.',
          })
          .exactOptional(),
        bidderLocation: z
          .array(
            z.object({
              bidProtocol: z
                .string()
                .meta({
                  description:
                    'The protocol that the bidder endpoint is using. OpenRTB protocols with prefix PROTOCOL_OPENRTB_PROTOBUF use proto buffer, otherwise use JSON.  Allowed values:  \n- PROTOCOL_ADX \n- PROTOCOL_OPENRTB_2_2 \n- PROTOCOL_OPENRTB_2_3 \n- PROTOCOL_OPENRTB_2_4 \n- PROTOCOL_OPENRTB_2_5 \n- PROTOCOL_OPENRTB_PROTOBUF_2_3 \n- PROTOCOL_OPENRTB_PROTOBUF_2_4 \n- PROTOCOL_OPENRTB_PROTOBUF_2_5',
                })
                .exactOptional(),
              maximumQps: z
                .int32()
                .meta({ description: 'The maximum queries per second the Ad Exchange will send.' })
                .exactOptional(),
              region: z
                .string()
                .meta({
                  description:
                    'The geographical region the Ad Exchange should send requests from. Only used by some quota systems, but always setting the value is recommended. Allowed values:  \n- ASIA \n- EUROPE \n- US_EAST \n- US_WEST',
                })
                .exactOptional(),
              url: z
                .string()
                .meta({ description: 'The URL to which the Ad Exchange will send bid requests.' })
                .exactOptional(),
            }),
          )
          .meta({ description: 'Your bidder locations that have distinct URLs.' })
          .exactOptional(),
        cookieMatchingNid: z
          .string()
          .meta({
            description:
              'The nid parameter value used in cookie match requests. Please contact your technical account manager if you need to change this.',
          })
          .exactOptional(),
        cookieMatchingUrl: z
          .string()
          .meta({ description: 'The base URL used in cookie match requests.' })
          .exactOptional(),
        kind: z
          .string()
          .default('adexchangebuyer#account')
          .meta({ description: 'Resource type.' })
          .exactOptional(),
        maximumActiveCreatives: z
          .int32()
          .meta({
            description:
              'The maximum number of active creatives that an account can have, where a creative is active if it was inserted or bid with in the last 30 days. Please contact your technical account manager if you need to change this.',
          })
          .exactOptional(),
        maximumTotalQps: z
          .int32()
          .meta({
            description:
              'The sum of all bidderLocation.maximumQps values cannot exceed this. Please contact your technical account manager if you need to change this.',
          })
          .exactOptional(),
        numberActiveCreatives: z
          .int32()
          .meta({
            description:
              'The number of creatives that this account inserted or bid with in the last 30 days.',
          })
          .exactOptional(),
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
      z.object({
        alt: z.literal('json').exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        userIp: z.string().exactOptional(),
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
      z.object({
        accountId: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        alt: z.literal('json').exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        userIp: z.string().exactOptional(),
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
      z.object({
        accountId: z.string(),
        billingId: z.string(),
        alt: z.literal('json').exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        userIp: z.string().exactOptional(),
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
      z.object({
        accountId: z.string(),
        billingId: z.string(),
        alt: z.literal('json').exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        userIp: z.string().exactOptional(),
        budgetAmount: z
          .string()
          .meta({
            description:
              'The daily budget amount in unit amount of the account currency to apply for the billingId provided. This is required for update requests.',
          })
          .exactOptional(),
        currencyCode: z
          .string()
          .meta({ description: 'The currency code for the buyer. This cannot be altered here.' })
          .exactOptional(),
        id: z
          .string()
          .meta({ description: 'The unique id that describes this item.' })
          .exactOptional(),
        kind: z
          .string()
          .default('adexchangebuyer#budget')
          .meta({ description: 'The kind of the resource, i.e. "adexchangebuyer#budget".' })
          .exactOptional(),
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
      z.object({
        accountId: z.string(),
        billingId: z.string(),
        alt: z.literal('json').exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        userIp: z.string().exactOptional(),
        budgetAmount: z
          .string()
          .meta({
            description:
              'The daily budget amount in unit amount of the account currency to apply for the billingId provided. This is required for update requests.',
          })
          .exactOptional(),
        currencyCode: z
          .string()
          .meta({ description: 'The currency code for the buyer. This cannot be altered here.' })
          .exactOptional(),
        id: z
          .string()
          .meta({ description: 'The unique id that describes this item.' })
          .exactOptional(),
        kind: z
          .string()
          .default('adexchangebuyer#budget')
          .meta({ description: 'The kind of the resource, i.e. "adexchangebuyer#budget".' })
          .exactOptional(),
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
      z.object({
        alt: z.literal('json').exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        userIp: z.string().exactOptional(),
        accountId: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.number().int(),
              ),
            ),
          )
          .exactOptional(),
        buyerCreativeId: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        dealsStatusFilter: z
          .enum(['approved', 'conditionally_approved', 'disapproved', 'not_checked'])
          .exactOptional(),
        maxResults: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(1000),
          )
          .exactOptional(),
        openAuctionStatusFilter: z
          .enum(['approved', 'conditionally_approved', 'disapproved', 'not_checked'])
          .exactOptional(),
        pageToken: z.string().exactOptional(),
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
      z.object({
        alt: z.literal('json').exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        userIp: z.string().exactOptional(),
        HTMLSnippet: z
          .string()
          .meta({
            description:
              'The HTML snippet that displays the ad when inserted in the web page. If set, videoURL, videoVastXML, and nativeAd should not be set.',
          })
          .exactOptional(),
        accountId: z.int32().meta({ description: 'Account id.' }).exactOptional(),
        adChoicesDestinationUrl: z
          .string()
          .meta({
            description:
              'The link to the Ad Preferences page. This is only supported for native ads.',
          })
          .exactOptional(),
        adTechnologyProviders: z
          .object({
            detectedProviderIds: z
              .array(z.string())
              .meta({
                description:
                  'The detected ad technology provider IDs for this creative. See https://storage.googleapis.com/adx-rtb-dictionaries/providers.csv for mapping of provider ID to provided name, a privacy policy URL, and a list of domains which can be attributed to the provider. If this creative contains provider IDs that are outside of those listed in the `BidRequest.adslot.consented_providers_settings.consented_providers` field on the  Authorized Buyers Real-Time Bidding protocol or the `BidRequest.user.ext.consented_providers_settings.consented_providers` field on the OpenRTB protocol, a bid submitted for a European Economic Area (EEA) user with this creative is not compliant with the GDPR policies as mentioned in the "Third-party Ad Technology Vendors" section of Authorized Buyers Program Guidelines.',
              })
              .exactOptional(),
            hasUnidentifiedProvider: z
              .boolean()
              .meta({
                description:
                  'Whether the creative contains an unidentified ad technology provider. If true, a bid submitted for a European Economic Area (EEA) user with this creative is not compliant with the GDPR policies as mentioned in the "Third-party Ad Technology Vendors" section of Authorized Buyers Program Guidelines.',
              })
              .exactOptional(),
          })
          .exactOptional(),
        advertiserId: z
          .array(z.string())
          .meta({
            description:
              'Detected advertiser id, if any. Read-only. This field should not be set in requests.',
          })
          .exactOptional(),
        advertiserName: z
          .string()
          .meta({
            description:
              'The name of the company being advertised in the creative. A list of advertisers is provided in the advertisers.txt file.',
          })
          .exactOptional(),
        agencyId: z
          .string()
          .meta({ description: 'The agency id for this creative.' })
          .exactOptional(),
        apiUploadTimestamp: z.iso
          .datetime({ offset: true })
          .meta({
            description:
              'The last upload timestamp of this creative if it was uploaded via API. Read-only. The value of this field is generated, and will be ignored for uploads. (formatted RFC 3339 timestamp).',
          })
          .exactOptional(),
        attribute: z
          .array(z.int32())
          .meta({
            description:
              'List of buyer selectable attributes for the ads that may be shown from this snippet. Each attribute is represented by an integer as defined in  buyer-declarable-creative-attributes.txt.',
          })
          .exactOptional(),
        buyerCreativeId: z
          .string()
          .meta({ description: 'A buyer-specific id identifying the creative in this ad.' })
          .exactOptional(),
        clickThroughUrl: z
          .array(z.string())
          .meta({ description: 'The set of destination urls for the snippet.' })
          .exactOptional(),
        corrections: z
          .array(
            z.object({
              contexts: z
                .array(
                  z.object({
                    auctionType: z
                      .array(z.string())
                      .meta({
                        description:
                          'Only set when contextType=AUCTION_TYPE. Represents the auction types this correction applies to.',
                      })
                      .exactOptional(),
                    contextType: z
                      .string()
                      .meta({
                        description:
                          'The type of context (e.g., location, platform, auction type, SSL-ness).',
                      })
                      .exactOptional(),
                    geoCriteriaId: z
                      .array(z.int32())
                      .meta({
                        description:
                          'Only set when contextType=LOCATION. Represents the geo criterias this correction applies to.',
                      })
                      .exactOptional(),
                    platform: z
                      .array(z.string())
                      .meta({
                        description:
                          'Only set when contextType=PLATFORM. Represents the platforms this correction applies to.',
                      })
                      .exactOptional(),
                  }),
                )
                .meta({
                  description: 'All known serving contexts containing serving status information.',
                })
                .exactOptional(),
              details: z
                .array(z.string())
                .meta({ description: 'Additional details about the correction.' })
                .exactOptional(),
              reason: z
                .string()
                .meta({ description: 'The type of correction that was applied to the creative.' })
                .exactOptional(),
            }),
          )
          .meta({
            description:
              'Shows any corrections that were applied to this creative. Read-only. This field should not be set in requests.',
          })
          .exactOptional(),
        creativeStatusIdentityType: z
          .string()
          .meta({
            description:
              'Creative status identity type that the creative item applies to. Ad Exchange real-time bidding is migrating to the sizeless creative verification. Originally, Ad Exchange assigned creative verification status to a unique combination of a buyer creative ID and creative dimensions. Post-migration, a single verification status will be assigned at the buyer creative ID level. This field allows to distinguish whether a given creative status applies to a unique combination of a buyer creative ID and creative dimensions, or to a buyer creative ID as a whole.',
          })
          .exactOptional(),
        dealsStatus: z
          .string()
          .meta({
            description:
              'Top-level deals status. Read-only. This field should not be set in requests. If disapproved, an entry for auctionType=DIRECT_DEALS (or ALL) in servingRestrictions will also exist. Note that this may be nuanced with other contextual restrictions, in which case it may be preferable to read from servingRestrictions directly.',
          })
          .exactOptional(),
        detectedDomains: z
          .array(z.string())
          .meta({
            description:
              'Detected domains for this creative. Read-only. This field should not be set in requests.',
          })
          .exactOptional(),
        filteringReasons: z
          .object({
            date: z
              .string()
              .meta({
                description:
                  'The date in ISO 8601 format for the data. The data is collected from 00:00:00 to 23:59:59 in PST.',
              })
              .exactOptional(),
            reasons: z
              .array(
                z.object({
                  filteringCount: z
                    .string()
                    .meta({
                      description:
                        'The number of times the creative was filtered for the status. The count is aggregated across all publishers on the exchange.',
                    })
                    .exactOptional(),
                  filteringStatus: z
                    .int32()
                    .meta({
                      description:
                        'The filtering status code as defined in  creative-status-codes.txt.',
                    })
                    .exactOptional(),
                }),
              )
              .meta({ description: 'The filtering reasons.' })
              .exactOptional(),
          })
          .meta({
            description:
              'The filtering reasons for the creative. Read-only. This field should not be set in requests.',
          })
          .exactOptional(),
        height: z.int32().meta({ description: 'Ad height.' }).exactOptional(),
        impressionTrackingUrl: z
          .array(z.string())
          .meta({ description: 'The set of urls to be called to record an impression.' })
          .exactOptional(),
        kind: z
          .string()
          .default('adexchangebuyer#creative')
          .meta({ description: 'Resource type.' })
          .exactOptional(),
        languages: z
          .array(z.string())
          .meta({
            description:
              'Detected languages for this creative. Read-only. This field should not be set in requests.',
          })
          .exactOptional(),
        nativeAd: z
          .object({
            advertiser: z.string().exactOptional(),
            appIcon: z
              .object({
                height: z.int32().exactOptional(),
                url: z.string().exactOptional(),
                width: z.int32().exactOptional(),
              })
              .meta({ description: 'The app icon, for app download ads.' })
              .exactOptional(),
            body: z.string().meta({ description: 'A long description of the ad.' }).exactOptional(),
            callToAction: z
              .string()
              .meta({ description: 'A label for the button that the user is supposed to click.' })
              .exactOptional(),
            clickLinkUrl: z
              .string()
              .meta({
                description: 'The URL that the browser/SDK will load when the user clicks the ad.',
              })
              .exactOptional(),
            clickTrackingUrl: z
              .string()
              .meta({ description: 'The URL to use for click tracking.' })
              .exactOptional(),
            headline: z.string().meta({ description: 'A short title for the ad.' }).exactOptional(),
            image: z
              .object({
                height: z.int32().exactOptional(),
                url: z.string().exactOptional(),
                width: z.int32().exactOptional(),
              })
              .meta({ description: 'A large image.' })
              .exactOptional(),
            impressionTrackingUrl: z
              .array(z.string())
              .meta({ description: 'The URLs are called when the impression is rendered.' })
              .exactOptional(),
            logo: z
              .object({
                height: z.int32().exactOptional(),
                url: z.string().exactOptional(),
                width: z.int32().exactOptional(),
              })
              .meta({ description: 'A smaller image, for the advertiser logo.' })
              .exactOptional(),
            price: z
              .string()
              .meta({ description: 'The price of the promoted app including the currency info.' })
              .exactOptional(),
            starRating: z
              .number()
              .meta({ description: 'The app rating in the app store. Must be in the range [0-5].' })
              .exactOptional(),
            videoURL: z
              .string()
              .meta({
                description:
                  'The URL of the XML VAST for a native ad. Note this is a separate field from resource.video_url.',
              })
              .exactOptional(),
          })
          .meta({
            description:
              'If nativeAd is set, HTMLSnippet, videoVastXML, and the videoURL outside of nativeAd should not be set. (The videoURL inside nativeAd can be set.)',
          })
          .exactOptional(),
        openAuctionStatus: z
          .string()
          .meta({
            description:
              'Top-level open auction status. Read-only. This field should not be set in requests. If disapproved, an entry for auctionType=OPEN_AUCTION (or ALL) in servingRestrictions will also exist. Note that this may be nuanced with other contextual restrictions, in which case it may be preferable to read from ServingRestrictions directly.',
          })
          .exactOptional(),
        productCategories: z
          .array(z.int32())
          .meta({
            description:
              'Detected product categories, if any. Each category is represented by an integer as defined in  ad-product-categories.txt. Read-only. This field should not be set in requests.',
          })
          .exactOptional(),
        restrictedCategories: z
          .array(z.int32())
          .meta({
            description:
              'All restricted categories for the ads that may be shown from this snippet. Each category is represented by an integer as defined in the  ad-restricted-categories.txt.',
          })
          .exactOptional(),
        sensitiveCategories: z
          .array(z.int32())
          .meta({
            description:
              'Detected sensitive categories, if any. Each category is represented by an integer as defined in  ad-sensitive-categories.txt. Read-only. This field should not be set in requests.',
          })
          .exactOptional(),
        servingRestrictions: z
          .array(
            z.object({
              contexts: z
                .array(
                  z.object({
                    auctionType: z
                      .array(z.string())
                      .meta({
                        description:
                          'Only set when contextType=AUCTION_TYPE. Represents the auction types this restriction applies to.',
                      })
                      .exactOptional(),
                    contextType: z
                      .string()
                      .meta({
                        description:
                          'The type of context (e.g., location, platform, auction type, SSL-ness).',
                      })
                      .exactOptional(),
                    geoCriteriaId: z
                      .array(z.int32())
                      .meta({
                        description:
                          'Only set when contextType=LOCATION. Represents the geo criterias this restriction applies to. Impressions are considered to match a context if either the user location or publisher location matches a given geoCriteriaId.',
                      })
                      .exactOptional(),
                    platform: z
                      .array(z.string())
                      .meta({
                        description:
                          'Only set when contextType=PLATFORM. Represents the platforms this restriction applies to.',
                      })
                      .exactOptional(),
                  }),
                )
                .meta({ description: 'All known contexts/restrictions.' })
                .exactOptional(),
              disapprovalReasons: z
                .array(
                  z.object({
                    details: z
                      .array(z.string())
                      .meta({ description: 'Additional details about the reason for disapproval.' })
                      .exactOptional(),
                    reason: z
                      .string()
                      .meta({ description: 'The categorized reason for disapproval.' })
                      .exactOptional(),
                  }),
                )
                .meta({
                  description:
                    'The reasons for disapproval within this restriction, if any. Note that not all disapproval reasons may be categorized, so it is possible for the creative to have a status of DISAPPROVED or CONDITIONALLY_APPROVED with an empty list for disapproval_reasons. In this case, please reach out to your TAM to help debug the issue.',
                })
                .exactOptional(),
              reason: z
                .string()
                .meta({
                  description:
                    'Why the creative is ineligible to serve in this context (e.g., it has been explicitly disapproved or is pending review).',
                })
                .exactOptional(),
            }),
          )
          .meta({
            description:
              'The granular status of this ad in specific contexts. A context here relates to where something ultimately serves (for example, a physical location, a platform, an HTTPS vs HTTP request, or the type of auction). Read-only. This field should not be set in requests. See the examples in the Creatives guide for more details.',
          })
          .exactOptional(),
        vendorType: z
          .array(z.int32())
          .meta({
            description:
              'List of vendor types for the ads that may be shown from this snippet. Each vendor type is represented by an integer as defined in vendors.txt.',
          })
          .exactOptional(),
        version: z
          .int32()
          .meta({
            description:
              'The version for this creative. Read-only. This field should not be set in requests.',
          })
          .exactOptional(),
        videoURL: z
          .string()
          .meta({
            description:
              'The URL to fetch a video ad. If set, HTMLSnippet, videoVastXML, and nativeAd should not be set. Note, this is different from resource.native_ad.video_url above.',
          })
          .exactOptional(),
        videoVastXML: z
          .string()
          .meta({
            description:
              'The contents of a VAST document for a video ad. This document should conform to the VAST 2.0 or 3.0 standard. If set, HTMLSnippet, videoURL, and nativeAd and should not be set.',
          })
          .exactOptional(),
        width: z.int32().meta({ description: 'Ad width.' }).exactOptional(),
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
      z.object({
        accountId: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        buyerCreativeId: z.string(),
        alt: z.literal('json').exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        userIp: z.string().exactOptional(),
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
      z.object({
        accountId: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        buyerCreativeId: z.string(),
        dealId: z.string(),
        alt: z.literal('json').exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        userIp: z.string().exactOptional(),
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
      z.object({
        accountId: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        buyerCreativeId: z.string(),
        alt: z.literal('json').exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        userIp: z.string().exactOptional(),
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
      z.object({
        accountId: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        buyerCreativeId: z.string(),
        dealId: z.string(),
        alt: z.literal('json').exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        userIp: z.string().exactOptional(),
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
      z.object({
        alt: z.literal('json').exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        userIp: z.string().exactOptional(),
        accountId: z.string(),
        endDateTime: z.string(),
        startDateTime: z.string(),
        maxResults: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(1000),
          )
          .exactOptional(),
        pageToken: z.string().exactOptional(),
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
      z.object({
        accountId: z.string(),
        alt: z.literal('json').exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        userIp: z.string().exactOptional(),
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
      z.object({
        accountId: z.string(),
        alt: z.literal('json').exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        userIp: z.string().exactOptional(),
        billingId: z
          .string()
          .meta({
            description:
              'The id for billing purposes, provided for reference. Leave this field blank for insert requests; the id will be generated automatically.',
          })
          .exactOptional(),
        configId: z
          .string()
          .meta({
            description:
              'The config id; generated automatically. Leave this field blank for insert requests.',
          })
          .exactOptional(),
        configName: z
          .string()
          .meta({
            description: 'The name of the config. Must be unique. Required for all requests.',
          })
          .exactOptional(),
        creativeType: z
          .array(z.string())
          .meta({
            description:
              'List must contain exactly one of PRETARGETING_CREATIVE_TYPE_HTML or PRETARGETING_CREATIVE_TYPE_VIDEO.',
          })
          .exactOptional(),
        dimensions: z
          .array(
            z.object({
              height: z.string().meta({ description: 'Height in pixels.' }).exactOptional(),
              width: z.string().meta({ description: 'Width in pixels.' }).exactOptional(),
            }),
          )
          .meta({
            description:
              'Requests which allow one of these (width, height) pairs will match. All pairs must be supported ad dimensions.',
          })
          .exactOptional(),
        excludedContentLabels: z
          .array(z.string())
          .meta({
            description:
              'Requests with any of these content labels will not match. Values are from content-labels.txt in the downloadable files section.',
          })
          .exactOptional(),
        excludedGeoCriteriaIds: z
          .array(z.string())
          .meta({
            description: 'Requests containing any of these geo criteria ids will not match.',
          })
          .exactOptional(),
        excludedPlacements: z
          .array(
            z.object({
              token: z
                .string()
                .meta({
                  description:
                    'The value of the placement. Interpretation depends on the placement type, e.g. URL for a site placement, channel name for a channel placement, app id for a mobile app placement.',
                })
                .exactOptional(),
              type: z.string().meta({ description: 'The type of the placement.' }).exactOptional(),
            }),
          )
          .meta({ description: 'Requests containing any of these placements will not match.' })
          .exactOptional(),
        excludedUserLists: z
          .array(z.string())
          .meta({ description: 'Requests containing any of these users list ids will not match.' })
          .exactOptional(),
        excludedVerticals: z
          .array(z.string())
          .meta({
            description:
              'Requests containing any of these vertical ids will not match. Values are from the publisher-verticals.txt file in the downloadable files section.',
          })
          .exactOptional(),
        geoCriteriaIds: z
          .array(z.string())
          .meta({ description: 'Requests containing any of these geo criteria ids will match.' })
          .exactOptional(),
        isActive: z
          .boolean()
          .meta({ description: 'Whether this config is active. Required for all requests.' })
          .exactOptional(),
        kind: z
          .string()
          .default('adexchangebuyer#pretargetingConfig')
          .meta({
            description: 'The kind of the resource, i.e. "adexchangebuyer#pretargetingConfig".',
          })
          .exactOptional(),
        languages: z
          .array(z.string())
          .meta({ description: 'Request containing any of these language codes will match.' })
          .exactOptional(),
        maximumQps: z
          .string()
          .meta({
            description:
              'The maximum QPS allocated to this pretargeting configuration, used for pretargeting-level QPS limits. By default, this is not set, which indicates that there is no QPS limit at the configuration level (a global or account-level limit may still be imposed).',
          })
          .exactOptional(),
        minimumViewabilityDecile: z
          .int32()
          .meta({
            description:
              'Requests where the predicted viewability is below the specified decile will not match. E.g. if the buyer sets this value to 5, requests from slots where the predicted viewability is below 50% will not match. If the predicted viewability is unknown this field will be ignored.',
          })
          .exactOptional(),
        mobileCarriers: z
          .array(z.string())
          .meta({
            description:
              'Requests containing any of these mobile carrier ids will match. Values are from mobile-carriers.csv in the downloadable files section.',
          })
          .exactOptional(),
        mobileDevices: z
          .array(z.string())
          .meta({
            description:
              'Requests containing any of these mobile device ids will match. Values are from mobile-devices.csv in the downloadable files section.',
          })
          .exactOptional(),
        mobileOperatingSystemVersions: z
          .array(z.string())
          .meta({
            description:
              'Requests containing any of these mobile operating system version ids will match. Values are from mobile-os.csv in the downloadable files section.',
          })
          .exactOptional(),
        placements: z
          .array(
            z.object({
              token: z
                .string()
                .meta({
                  description:
                    'The value of the placement. Interpretation depends on the placement type, e.g. URL for a site placement, channel name for a channel placement, app id for a mobile app placement.',
                })
                .exactOptional(),
              type: z.string().meta({ description: 'The type of the placement.' }).exactOptional(),
            }),
          )
          .meta({ description: 'Requests containing any of these placements will match.' })
          .exactOptional(),
        platforms: z
          .array(z.string())
          .meta({
            description:
              'Requests matching any of these platforms will match. Possible values are PRETARGETING_PLATFORM_MOBILE, PRETARGETING_PLATFORM_DESKTOP, and PRETARGETING_PLATFORM_TABLET.',
          })
          .exactOptional(),
        supportedCreativeAttributes: z
          .array(z.string())
          .meta({
            description:
              'Creative attributes should be declared here if all creatives corresponding to this pretargeting configuration have that creative attribute. Values are from pretargetable-creative-attributes.txt in the downloadable files section.',
          })
          .exactOptional(),
        userIdentifierDataRequired: z
          .array(z.string())
          .meta({
            description:
              "Requests containing the specified type of user data will match. Possible values are HOSTED_MATCH_DATA, which means the request is cookie-targetable and has a match in the buyer's hosted match table, and COOKIE_OR_IDFA, which means the request has either a targetable cookie or an iOS IDFA.",
          })
          .exactOptional(),
        userLists: z
          .array(z.string())
          .meta({ description: 'Requests containing any of these user list ids will match.' })
          .exactOptional(),
        vendorTypes: z
          .array(z.string())
          .meta({
            description:
              'Requests that allow any of these vendor ids will match. Values are from vendors.txt in the downloadable files section.',
          })
          .exactOptional(),
        verticals: z
          .array(z.string())
          .meta({ description: 'Requests containing any of these vertical ids will match.' })
          .exactOptional(),
        videoPlayerSizes: z
          .array(
            z.object({
              aspectRatio: z
                .string()
                .meta({
                  description:
                    'The type of aspect ratio. Leave this field blank to match all aspect ratios.',
                })
                .exactOptional(),
              minHeight: z
                .string()
                .meta({
                  description:
                    'The minimum player height in pixels. Leave this field blank to match any player height.',
                })
                .exactOptional(),
              minWidth: z
                .string()
                .meta({
                  description:
                    'The minimum player width in pixels. Leave this field blank to match any player width.',
                })
                .exactOptional(),
            }),
          )
          .meta({
            description:
              'Video requests satisfying any of these player size constraints will match.',
          })
          .exactOptional(),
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
      z.object({
        accountId: z.string(),
        configId: z.string(),
        alt: z.literal('json').exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        userIp: z.string().exactOptional(),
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
      z.object({
        accountId: z.string(),
        configId: z.string(),
        alt: z.literal('json').exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        userIp: z.string().exactOptional(),
        billingId: z
          .string()
          .meta({
            description:
              'The id for billing purposes, provided for reference. Leave this field blank for insert requests; the id will be generated automatically.',
          })
          .exactOptional(),
        configName: z
          .string()
          .meta({
            description: 'The name of the config. Must be unique. Required for all requests.',
          })
          .exactOptional(),
        creativeType: z
          .array(z.string())
          .meta({
            description:
              'List must contain exactly one of PRETARGETING_CREATIVE_TYPE_HTML or PRETARGETING_CREATIVE_TYPE_VIDEO.',
          })
          .exactOptional(),
        dimensions: z
          .array(
            z.object({
              height: z.string().meta({ description: 'Height in pixels.' }).exactOptional(),
              width: z.string().meta({ description: 'Width in pixels.' }).exactOptional(),
            }),
          )
          .meta({
            description:
              'Requests which allow one of these (width, height) pairs will match. All pairs must be supported ad dimensions.',
          })
          .exactOptional(),
        excludedContentLabels: z
          .array(z.string())
          .meta({
            description:
              'Requests with any of these content labels will not match. Values are from content-labels.txt in the downloadable files section.',
          })
          .exactOptional(),
        excludedGeoCriteriaIds: z
          .array(z.string())
          .meta({
            description: 'Requests containing any of these geo criteria ids will not match.',
          })
          .exactOptional(),
        excludedPlacements: z
          .array(
            z.object({
              token: z
                .string()
                .meta({
                  description:
                    'The value of the placement. Interpretation depends on the placement type, e.g. URL for a site placement, channel name for a channel placement, app id for a mobile app placement.',
                })
                .exactOptional(),
              type: z.string().meta({ description: 'The type of the placement.' }).exactOptional(),
            }),
          )
          .meta({ description: 'Requests containing any of these placements will not match.' })
          .exactOptional(),
        excludedUserLists: z
          .array(z.string())
          .meta({ description: 'Requests containing any of these users list ids will not match.' })
          .exactOptional(),
        excludedVerticals: z
          .array(z.string())
          .meta({
            description:
              'Requests containing any of these vertical ids will not match. Values are from the publisher-verticals.txt file in the downloadable files section.',
          })
          .exactOptional(),
        geoCriteriaIds: z
          .array(z.string())
          .meta({ description: 'Requests containing any of these geo criteria ids will match.' })
          .exactOptional(),
        isActive: z
          .boolean()
          .meta({ description: 'Whether this config is active. Required for all requests.' })
          .exactOptional(),
        kind: z
          .string()
          .default('adexchangebuyer#pretargetingConfig')
          .meta({
            description: 'The kind of the resource, i.e. "adexchangebuyer#pretargetingConfig".',
          })
          .exactOptional(),
        languages: z
          .array(z.string())
          .meta({ description: 'Request containing any of these language codes will match.' })
          .exactOptional(),
        maximumQps: z
          .string()
          .meta({
            description:
              'The maximum QPS allocated to this pretargeting configuration, used for pretargeting-level QPS limits. By default, this is not set, which indicates that there is no QPS limit at the configuration level (a global or account-level limit may still be imposed).',
          })
          .exactOptional(),
        minimumViewabilityDecile: z
          .int32()
          .meta({
            description:
              'Requests where the predicted viewability is below the specified decile will not match. E.g. if the buyer sets this value to 5, requests from slots where the predicted viewability is below 50% will not match. If the predicted viewability is unknown this field will be ignored.',
          })
          .exactOptional(),
        mobileCarriers: z
          .array(z.string())
          .meta({
            description:
              'Requests containing any of these mobile carrier ids will match. Values are from mobile-carriers.csv in the downloadable files section.',
          })
          .exactOptional(),
        mobileDevices: z
          .array(z.string())
          .meta({
            description:
              'Requests containing any of these mobile device ids will match. Values are from mobile-devices.csv in the downloadable files section.',
          })
          .exactOptional(),
        mobileOperatingSystemVersions: z
          .array(z.string())
          .meta({
            description:
              'Requests containing any of these mobile operating system version ids will match. Values are from mobile-os.csv in the downloadable files section.',
          })
          .exactOptional(),
        placements: z
          .array(
            z.object({
              token: z
                .string()
                .meta({
                  description:
                    'The value of the placement. Interpretation depends on the placement type, e.g. URL for a site placement, channel name for a channel placement, app id for a mobile app placement.',
                })
                .exactOptional(),
              type: z.string().meta({ description: 'The type of the placement.' }).exactOptional(),
            }),
          )
          .meta({ description: 'Requests containing any of these placements will match.' })
          .exactOptional(),
        platforms: z
          .array(z.string())
          .meta({
            description:
              'Requests matching any of these platforms will match. Possible values are PRETARGETING_PLATFORM_MOBILE, PRETARGETING_PLATFORM_DESKTOP, and PRETARGETING_PLATFORM_TABLET.',
          })
          .exactOptional(),
        supportedCreativeAttributes: z
          .array(z.string())
          .meta({
            description:
              'Creative attributes should be declared here if all creatives corresponding to this pretargeting configuration have that creative attribute. Values are from pretargetable-creative-attributes.txt in the downloadable files section.',
          })
          .exactOptional(),
        userIdentifierDataRequired: z
          .array(z.string())
          .meta({
            description:
              "Requests containing the specified type of user data will match. Possible values are HOSTED_MATCH_DATA, which means the request is cookie-targetable and has a match in the buyer's hosted match table, and COOKIE_OR_IDFA, which means the request has either a targetable cookie or an iOS IDFA.",
          })
          .exactOptional(),
        userLists: z
          .array(z.string())
          .meta({ description: 'Requests containing any of these user list ids will match.' })
          .exactOptional(),
        vendorTypes: z
          .array(z.string())
          .meta({
            description:
              'Requests that allow any of these vendor ids will match. Values are from vendors.txt in the downloadable files section.',
          })
          .exactOptional(),
        verticals: z
          .array(z.string())
          .meta({ description: 'Requests containing any of these vertical ids will match.' })
          .exactOptional(),
        videoPlayerSizes: z
          .array(
            z.object({
              aspectRatio: z
                .string()
                .meta({
                  description:
                    'The type of aspect ratio. Leave this field blank to match all aspect ratios.',
                })
                .exactOptional(),
              minHeight: z
                .string()
                .meta({
                  description:
                    'The minimum player height in pixels. Leave this field blank to match any player height.',
                })
                .exactOptional(),
              minWidth: z
                .string()
                .meta({
                  description:
                    'The minimum player width in pixels. Leave this field blank to match any player width.',
                })
                .exactOptional(),
            }),
          )
          .meta({
            description:
              'Video requests satisfying any of these player size constraints will match.',
          })
          .exactOptional(),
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
      z.object({
        accountId: z.string(),
        configId: z.string(),
        alt: z.literal('json').exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        userIp: z.string().exactOptional(),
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
      z.object({
        accountId: z.string(),
        configId: z.string(),
        alt: z.literal('json').exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        userIp: z.string().exactOptional(),
        billingId: z
          .string()
          .meta({
            description:
              'The id for billing purposes, provided for reference. Leave this field blank for insert requests; the id will be generated automatically.',
          })
          .exactOptional(),
        configName: z
          .string()
          .meta({
            description: 'The name of the config. Must be unique. Required for all requests.',
          })
          .exactOptional(),
        creativeType: z
          .array(z.string())
          .meta({
            description:
              'List must contain exactly one of PRETARGETING_CREATIVE_TYPE_HTML or PRETARGETING_CREATIVE_TYPE_VIDEO.',
          })
          .exactOptional(),
        dimensions: z
          .array(
            z.object({
              height: z.string().meta({ description: 'Height in pixels.' }).exactOptional(),
              width: z.string().meta({ description: 'Width in pixels.' }).exactOptional(),
            }),
          )
          .meta({
            description:
              'Requests which allow one of these (width, height) pairs will match. All pairs must be supported ad dimensions.',
          })
          .exactOptional(),
        excludedContentLabels: z
          .array(z.string())
          .meta({
            description:
              'Requests with any of these content labels will not match. Values are from content-labels.txt in the downloadable files section.',
          })
          .exactOptional(),
        excludedGeoCriteriaIds: z
          .array(z.string())
          .meta({
            description: 'Requests containing any of these geo criteria ids will not match.',
          })
          .exactOptional(),
        excludedPlacements: z
          .array(
            z.object({
              token: z
                .string()
                .meta({
                  description:
                    'The value of the placement. Interpretation depends on the placement type, e.g. URL for a site placement, channel name for a channel placement, app id for a mobile app placement.',
                })
                .exactOptional(),
              type: z.string().meta({ description: 'The type of the placement.' }).exactOptional(),
            }),
          )
          .meta({ description: 'Requests containing any of these placements will not match.' })
          .exactOptional(),
        excludedUserLists: z
          .array(z.string())
          .meta({ description: 'Requests containing any of these users list ids will not match.' })
          .exactOptional(),
        excludedVerticals: z
          .array(z.string())
          .meta({
            description:
              'Requests containing any of these vertical ids will not match. Values are from the publisher-verticals.txt file in the downloadable files section.',
          })
          .exactOptional(),
        geoCriteriaIds: z
          .array(z.string())
          .meta({ description: 'Requests containing any of these geo criteria ids will match.' })
          .exactOptional(),
        isActive: z
          .boolean()
          .meta({ description: 'Whether this config is active. Required for all requests.' })
          .exactOptional(),
        kind: z
          .string()
          .default('adexchangebuyer#pretargetingConfig')
          .meta({
            description: 'The kind of the resource, i.e. "adexchangebuyer#pretargetingConfig".',
          })
          .exactOptional(),
        languages: z
          .array(z.string())
          .meta({ description: 'Request containing any of these language codes will match.' })
          .exactOptional(),
        maximumQps: z
          .string()
          .meta({
            description:
              'The maximum QPS allocated to this pretargeting configuration, used for pretargeting-level QPS limits. By default, this is not set, which indicates that there is no QPS limit at the configuration level (a global or account-level limit may still be imposed).',
          })
          .exactOptional(),
        minimumViewabilityDecile: z
          .int32()
          .meta({
            description:
              'Requests where the predicted viewability is below the specified decile will not match. E.g. if the buyer sets this value to 5, requests from slots where the predicted viewability is below 50% will not match. If the predicted viewability is unknown this field will be ignored.',
          })
          .exactOptional(),
        mobileCarriers: z
          .array(z.string())
          .meta({
            description:
              'Requests containing any of these mobile carrier ids will match. Values are from mobile-carriers.csv in the downloadable files section.',
          })
          .exactOptional(),
        mobileDevices: z
          .array(z.string())
          .meta({
            description:
              'Requests containing any of these mobile device ids will match. Values are from mobile-devices.csv in the downloadable files section.',
          })
          .exactOptional(),
        mobileOperatingSystemVersions: z
          .array(z.string())
          .meta({
            description:
              'Requests containing any of these mobile operating system version ids will match. Values are from mobile-os.csv in the downloadable files section.',
          })
          .exactOptional(),
        placements: z
          .array(
            z.object({
              token: z
                .string()
                .meta({
                  description:
                    'The value of the placement. Interpretation depends on the placement type, e.g. URL for a site placement, channel name for a channel placement, app id for a mobile app placement.',
                })
                .exactOptional(),
              type: z.string().meta({ description: 'The type of the placement.' }).exactOptional(),
            }),
          )
          .meta({ description: 'Requests containing any of these placements will match.' })
          .exactOptional(),
        platforms: z
          .array(z.string())
          .meta({
            description:
              'Requests matching any of these platforms will match. Possible values are PRETARGETING_PLATFORM_MOBILE, PRETARGETING_PLATFORM_DESKTOP, and PRETARGETING_PLATFORM_TABLET.',
          })
          .exactOptional(),
        supportedCreativeAttributes: z
          .array(z.string())
          .meta({
            description:
              'Creative attributes should be declared here if all creatives corresponding to this pretargeting configuration have that creative attribute. Values are from pretargetable-creative-attributes.txt in the downloadable files section.',
          })
          .exactOptional(),
        userIdentifierDataRequired: z
          .array(z.string())
          .meta({
            description:
              "Requests containing the specified type of user data will match. Possible values are HOSTED_MATCH_DATA, which means the request is cookie-targetable and has a match in the buyer's hosted match table, and COOKIE_OR_IDFA, which means the request has either a targetable cookie or an iOS IDFA.",
          })
          .exactOptional(),
        userLists: z
          .array(z.string())
          .meta({ description: 'Requests containing any of these user list ids will match.' })
          .exactOptional(),
        vendorTypes: z
          .array(z.string())
          .meta({
            description:
              'Requests that allow any of these vendor ids will match. Values are from vendors.txt in the downloadable files section.',
          })
          .exactOptional(),
        verticals: z
          .array(z.string())
          .meta({ description: 'Requests containing any of these vertical ids will match.' })
          .exactOptional(),
        videoPlayerSizes: z
          .array(
            z.object({
              aspectRatio: z
                .string()
                .meta({
                  description:
                    'The type of aspect ratio. Leave this field blank to match all aspect ratios.',
                })
                .exactOptional(),
              minHeight: z
                .string()
                .meta({
                  description:
                    'The minimum player height in pixels. Leave this field blank to match any player height.',
                })
                .exactOptional(),
              minWidth: z
                .string()
                .meta({
                  description:
                    'The minimum player width in pixels. Leave this field blank to match any player width.',
                })
                .exactOptional(),
            }),
          )
          .meta({
            description:
              'Video requests satisfying any of these player size constraints will match.',
          })
          .exactOptional(),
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
      z.object({
        privateAuctionId: z.string(),
        alt: z.literal('json').exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        userIp: z.string().exactOptional(),
        externalDealId: z
          .string()
          .meta({ description: 'The externalDealId of the deal to be updated.' })
          .exactOptional(),
        note: MarketplaceNoteSchema.exactOptional(),
        proposalRevisionNumber: z
          .string()
          .meta({ description: 'The current revision number of the proposal to be updated.' })
          .exactOptional(),
        updateAction: z
          .string()
          .meta({ description: 'The proposed action on the private auction proposal.' })
          .exactOptional(),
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
      z.object({
        alt: z.literal('json').exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        userIp: z.string().exactOptional(),
        pqlQuery: z.string().exactOptional(),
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
      z.object({
        productId: z.string(),
        alt: z.literal('json').exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        userIp: z.string().exactOptional(),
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
      z.object({
        alt: z.literal('json').exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        userIp: z.string().exactOptional(),
        proposals: z
          .array(ProposalSchema)
          .meta({ description: 'The list of proposals to create.' })
          .exactOptional(),
        webPropertyCode: z
          .string()
          .meta({ description: 'Web property id of the seller creating these orders' })
          .exactOptional(),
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
      z.object({
        alt: z.literal('json').exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        userIp: z.string().exactOptional(),
        pqlQuery: z.string().exactOptional(),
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
      z.object({
        proposalId: z.string(),
        alt: z.literal('json').exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        userIp: z.string().exactOptional(),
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
      z.object({
        proposalId: z.string(),
        alt: z.literal('json').exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        userIp: z.string().exactOptional(),
        pqlQuery: z.string().exactOptional(),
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
      z.object({
        proposalId: z.string(),
        alt: z.literal('json').exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        userIp: z.string().exactOptional(),
        dealIds: z
          .array(z.string())
          .meta({ description: 'List of deals to delete for a given proposal' })
          .exactOptional(),
        proposalRevisionNumber: z
          .string()
          .meta({ description: 'The last known proposal revision number.' })
          .exactOptional(),
        updateAction: z
          .string()
          .meta({ description: 'Indicates an optional action to take on the proposal' })
          .exactOptional(),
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
      z.object({
        proposalId: z.string(),
        alt: z.literal('json').exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        userIp: z.string().exactOptional(),
        deals: z
          .array(MarketplaceDealSchema)
          .meta({ description: 'The list of deals to add' })
          .exactOptional(),
        proposalRevisionNumber: z
          .string()
          .meta({ description: 'The last known proposal revision number.' })
          .exactOptional(),
        updateAction: z
          .string()
          .meta({ description: 'Indicates an optional action to take on the proposal' })
          .exactOptional(),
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
      z.object({
        proposalId: z.string(),
        alt: z.literal('json').exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        userIp: z.string().exactOptional(),
        deals: z
          .array(MarketplaceDealSchema)
          .meta({
            description:
              'List of deals to edit. Service may perform 3 different operations based on comparison of deals in this list vs deals already persisted in database: 1. Add new deal to proposal If a deal in this list does not exist in the proposal, the service will create a new deal and add it to the proposal. Validation will follow AddOrderDealsRequest. 2. Update existing deal in the proposal If a deal in this list already exist in the proposal, the service will update that existing deal to this new deal in the request. Validation will follow UpdateOrderDealsRequest. 3. Delete deals from the proposal (just need the id) If a existing deal in the proposal is not present in this list, the service will delete that deal from the proposal. Validation will follow DeleteOrderDealsRequest.',
          })
          .exactOptional(),
        proposal: ProposalSchema.exactOptional(),
        proposalRevisionNumber: z
          .string()
          .meta({ description: 'The last known revision number for the proposal.' })
          .exactOptional(),
        updateAction: z
          .string()
          .meta({ description: 'Indicates an optional action to take on the proposal' })
          .exactOptional(),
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
      z.object({
        proposalId: z.string(),
        alt: z.literal('json').exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        userIp: z.string().exactOptional(),
        pqlQuery: z.string().exactOptional(),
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
      z.object({
        proposalId: z.string(),
        alt: z.literal('json').exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        userIp: z.string().exactOptional(),
        notes: z
          .array(MarketplaceNoteSchema)
          .meta({ description: 'The list of notes to add.' })
          .exactOptional(),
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
      z.object({
        proposalId: z.string(),
        alt: z.literal('json').exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        userIp: z.string().exactOptional(),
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
      z.object({
        proposalId: z.string(),
        revisionNumber: z.string(),
        updateAction: z.enum([
          'accept',
          'cancel',
          'propose',
          'proposeAndAccept',
          'unknownAction',
          'updateNonTerms',
        ]),
        alt: z.literal('json').exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        userIp: z.string().exactOptional(),
        billedBuyer: BuyerSchema.exactOptional(),
        buyer: BuyerSchema.exactOptional(),
        buyerContacts: z
          .array(ContactInformationSchema)
          .meta({ description: 'Optional contact information of the buyer. (seller-readonly)' })
          .exactOptional(),
        buyerPrivateData: PrivateDataSchema.exactOptional(),
        dbmAdvertiserIds: z
          .array(z.string())
          .meta({ description: 'IDs of DBM advertisers permission to this proposal.' })
          .exactOptional(),
        hasBuyerSignedOff: z
          .boolean()
          .meta({
            description:
              'When an proposal is in an accepted state, indicates whether the buyer has signed off. Once both sides have signed off on a deal, the proposal can be finalized by the seller. (seller-readonly)',
          })
          .exactOptional(),
        hasSellerSignedOff: z
          .boolean()
          .meta({
            description:
              'When an proposal is in an accepted state, indicates whether the buyer has signed off Once both sides have signed off on a deal, the proposal can be finalized by the seller. (buyer-readonly)',
          })
          .exactOptional(),
        inventorySource: z
          .string()
          .meta({
            description: 'What exchange will provide this inventory (readonly, except on create).',
          })
          .exactOptional(),
        isRenegotiating: z
          .boolean()
          .meta({ description: 'True if the proposal is being renegotiated (readonly).' })
          .exactOptional(),
        isSetupComplete: z
          .boolean()
          .meta({
            description:
              'True, if the buyside inventory setup is complete for this proposal. (readonly, except via OrderSetupCompleted action) Deprecated in favor of deal level setup complete flag.',
          })
          .exactOptional(),
        kind: z
          .string()
          .default('adexchangebuyer#proposal')
          .meta({
            description:
              'Identifies what kind of resource this is. Value: the fixed string "adexchangebuyer#proposal".',
          })
          .exactOptional(),
        labels: z
          .array(MarketplaceLabelSchema)
          .meta({ description: 'List of labels associated with the proposal. (readonly)' })
          .exactOptional(),
        lastUpdaterOrCommentorRole: z
          .string()
          .meta({
            description:
              'The role of the last user that either updated the proposal or left a comment. (readonly)',
          })
          .exactOptional(),
        name: z
          .string()
          .meta({ description: 'The name for the proposal (updatable)' })
          .exactOptional(),
        negotiationId: z
          .string()
          .meta({
            description: 'Optional negotiation id if this proposal is a preferred deal proposal.',
          })
          .exactOptional(),
        originatorRole: z
          .string()
          .meta({
            description: 'Indicates whether the buyer/seller created the proposal.(readonly)',
          })
          .exactOptional(),
        privateAuctionId: z
          .string()
          .meta({
            description:
              'Optional private auction id if this proposal is a private auction proposal.',
          })
          .exactOptional(),
        proposalState: z
          .string()
          .meta({ description: 'The current state of the proposal. (readonly)' })
          .exactOptional(),
        revisionTimeMs: z
          .string()
          .meta({
            description: 'The time (ms since epoch) when the proposal was last revised (readonly).',
          })
          .exactOptional(),
        seller: SellerSchema.exactOptional(),
        sellerContacts: z
          .array(ContactInformationSchema)
          .meta({ description: 'Optional contact information of the seller (buyer-readonly).' })
          .exactOptional(),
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
      z.object({
        proposalId: z.string(),
        revisionNumber: z.string(),
        updateAction: z.enum([
          'accept',
          'cancel',
          'propose',
          'proposeAndAccept',
          'unknownAction',
          'updateNonTerms',
        ]),
        alt: z.literal('json').exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        userIp: z.string().exactOptional(),
        billedBuyer: BuyerSchema.exactOptional(),
        buyer: BuyerSchema.exactOptional(),
        buyerContacts: z
          .array(ContactInformationSchema)
          .meta({ description: 'Optional contact information of the buyer. (seller-readonly)' })
          .exactOptional(),
        buyerPrivateData: PrivateDataSchema.exactOptional(),
        dbmAdvertiserIds: z
          .array(z.string())
          .meta({ description: 'IDs of DBM advertisers permission to this proposal.' })
          .exactOptional(),
        hasBuyerSignedOff: z
          .boolean()
          .meta({
            description:
              'When an proposal is in an accepted state, indicates whether the buyer has signed off. Once both sides have signed off on a deal, the proposal can be finalized by the seller. (seller-readonly)',
          })
          .exactOptional(),
        hasSellerSignedOff: z
          .boolean()
          .meta({
            description:
              'When an proposal is in an accepted state, indicates whether the buyer has signed off Once both sides have signed off on a deal, the proposal can be finalized by the seller. (buyer-readonly)',
          })
          .exactOptional(),
        inventorySource: z
          .string()
          .meta({
            description: 'What exchange will provide this inventory (readonly, except on create).',
          })
          .exactOptional(),
        isRenegotiating: z
          .boolean()
          .meta({ description: 'True if the proposal is being renegotiated (readonly).' })
          .exactOptional(),
        isSetupComplete: z
          .boolean()
          .meta({
            description:
              'True, if the buyside inventory setup is complete for this proposal. (readonly, except via OrderSetupCompleted action) Deprecated in favor of deal level setup complete flag.',
          })
          .exactOptional(),
        kind: z
          .string()
          .default('adexchangebuyer#proposal')
          .meta({
            description:
              'Identifies what kind of resource this is. Value: the fixed string "adexchangebuyer#proposal".',
          })
          .exactOptional(),
        labels: z
          .array(MarketplaceLabelSchema)
          .meta({ description: 'List of labels associated with the proposal. (readonly)' })
          .exactOptional(),
        lastUpdaterOrCommentorRole: z
          .string()
          .meta({
            description:
              'The role of the last user that either updated the proposal or left a comment. (readonly)',
          })
          .exactOptional(),
        name: z
          .string()
          .meta({ description: 'The name for the proposal (updatable)' })
          .exactOptional(),
        negotiationId: z
          .string()
          .meta({
            description: 'Optional negotiation id if this proposal is a preferred deal proposal.',
          })
          .exactOptional(),
        originatorRole: z
          .string()
          .meta({
            description: 'Indicates whether the buyer/seller created the proposal.(readonly)',
          })
          .exactOptional(),
        privateAuctionId: z
          .string()
          .meta({
            description:
              'Optional private auction id if this proposal is a private auction proposal.',
          })
          .exactOptional(),
        proposalState: z
          .string()
          .meta({ description: 'The current state of the proposal. (readonly)' })
          .exactOptional(),
        revisionTimeMs: z
          .string()
          .meta({
            description: 'The time (ms since epoch) when the proposal was last revised (readonly).',
          })
          .exactOptional(),
        seller: SellerSchema.exactOptional(),
        sellerContacts: z
          .array(ContactInformationSchema)
          .meta({ description: 'Optional contact information of the seller (buyer-readonly).' })
          .exactOptional(),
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
      z.object({
        accountId: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        alt: z.literal('json').exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        userIp: z.string().exactOptional(),
      }),
    )
    .output(GetPublisherProfilesByAccountIdResponseSchema),
}
