import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema } from 'effect'
import { CreativeDealIdsSchema, CreativeSchema, CreativesListSchema } from '../components'

const t = initTRPC.create()

export const creativesRouter = t.router({
  getCreatives: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          alt: Schema.optionalKey(Schema.Literal('json')),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          userIp: Schema.optionalKey(Schema.String),
          accountId: Schema.optionalKey(Schema.Array(Schema.Number.check(Schema.isInt()))),
          buyerCreativeId: Schema.optionalKey(Schema.Array(Schema.String)),
          dealsStatusFilter: Schema.optionalKey(
            Schema.Literals(['approved', 'conditionally_approved', 'disapproved', 'not_checked']),
          ),
          maxResults: Schema.optionalKey(
            Schema.Number.check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(1000),
            ),
          ),
          openAuctionStatusFilter: Schema.optionalKey(
            Schema.Literals(['approved', 'conditionally_approved', 'disapproved', 'not_checked']),
          ),
          pageToken: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CreativesListSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCreatives: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          alt: Schema.optionalKey(Schema.Literal('json')),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          userIp: Schema.optionalKey(Schema.String),
          HTMLSnippet: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The HTML snippet that displays the ad when inserted in the web page. If set, videoURL, videoVastXML, and nativeAd should not be set.',
            }),
          ),
          accountId: Schema.optionalKey(
            Schema.Number.check(Schema.isInt32()).annotate({ description: 'Account id.' }),
          ),
          adChoicesDestinationUrl: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The link to the Ad Preferences page. This is only supported for native ads.',
            }),
          ),
          adTechnologyProviders: Schema.optionalKey(
            Schema.Struct({
              detectedProviderIds: Schema.optionalKey(
                Schema.Array(Schema.String).annotate({
                  description:
                    'The detected ad technology provider IDs for this creative. See https://storage.googleapis.com/adx-rtb-dictionaries/providers.csv for mapping of provider ID to provided name, a privacy policy URL, and a list of domains which can be attributed to the provider. If this creative contains provider IDs that are outside of those listed in the `BidRequest.adslot.consented_providers_settings.consented_providers` field on the  Authorized Buyers Real-Time Bidding protocol or the `BidRequest.user.ext.consented_providers_settings.consented_providers` field on the OpenRTB protocol, a bid submitted for a European Economic Area (EEA) user with this creative is not compliant with the GDPR policies as mentioned in the "Third-party Ad Technology Vendors" section of Authorized Buyers Program Guidelines.',
                }),
              ),
              hasUnidentifiedProvider: Schema.optionalKey(
                Schema.Boolean.annotate({
                  description:
                    'Whether the creative contains an unidentified ad technology provider. If true, a bid submitted for a European Economic Area (EEA) user with this creative is not compliant with the GDPR policies as mentioned in the "Third-party Ad Technology Vendors" section of Authorized Buyers Program Guidelines.',
                }),
              ),
            }),
          ),
          advertiserId: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description:
                'Detected advertiser id, if any. Read-only. This field should not be set in requests.',
            }),
          ),
          advertiserName: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The name of the company being advertised in the creative. A list of advertisers is provided in the advertisers.txt file.',
            }),
          ),
          agencyId: Schema.optionalKey(
            Schema.String.annotate({ description: 'The agency id for this creative.' }),
          ),
          apiUploadTimestamp: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ).annotate({
              description:
                'The last upload timestamp of this creative if it was uploaded via API. Read-only. The value of this field is generated, and will be ignored for uploads. (formatted RFC 3339 timestamp).',
            }),
          ),
          attribute: Schema.optionalKey(
            Schema.Array(Schema.Number.check(Schema.isInt32())).annotate({
              description:
                'List of buyer selectable attributes for the ads that may be shown from this snippet. Each attribute is represented by an integer as defined in  buyer-declarable-creative-attributes.txt.',
            }),
          ),
          buyerCreativeId: Schema.optionalKey(
            Schema.String.annotate({
              description: 'A buyer-specific id identifying the creative in this ad.',
            }),
          ),
          clickThroughUrl: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description: 'The set of destination urls for the snippet.',
            }),
          ),
          corrections: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                contexts: Schema.optionalKey(
                  Schema.Array(
                    Schema.Struct({
                      auctionType: Schema.optionalKey(
                        Schema.Array(Schema.String).annotate({
                          description:
                            'Only set when contextType=AUCTION_TYPE. Represents the auction types this correction applies to.',
                        }),
                      ),
                      contextType: Schema.optionalKey(
                        Schema.String.annotate({
                          description:
                            'The type of context (e.g., location, platform, auction type, SSL-ness).',
                        }),
                      ),
                      geoCriteriaId: Schema.optionalKey(
                        Schema.Array(Schema.Number.check(Schema.isInt32())).annotate({
                          description:
                            'Only set when contextType=LOCATION. Represents the geo criterias this correction applies to.',
                        }),
                      ),
                      platform: Schema.optionalKey(
                        Schema.Array(Schema.String).annotate({
                          description:
                            'Only set when contextType=PLATFORM. Represents the platforms this correction applies to.',
                        }),
                      ),
                    }),
                  ).annotate({
                    description:
                      'All known serving contexts containing serving status information.',
                  }),
                ),
                details: Schema.optionalKey(
                  Schema.Array(Schema.String).annotate({
                    description: 'Additional details about the correction.',
                  }),
                ),
                reason: Schema.optionalKey(
                  Schema.String.annotate({
                    description: 'The type of correction that was applied to the creative.',
                  }),
                ),
              }),
            ).annotate({
              description:
                'Shows any corrections that were applied to this creative. Read-only. This field should not be set in requests.',
            }),
          ),
          creativeStatusIdentityType: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Creative status identity type that the creative item applies to. Ad Exchange real-time bidding is migrating to the sizeless creative verification. Originally, Ad Exchange assigned creative verification status to a unique combination of a buyer creative ID and creative dimensions. Post-migration, a single verification status will be assigned at the buyer creative ID level. This field allows to distinguish whether a given creative status applies to a unique combination of a buyer creative ID and creative dimensions, or to a buyer creative ID as a whole.',
            }),
          ),
          dealsStatus: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Top-level deals status. Read-only. This field should not be set in requests. If disapproved, an entry for auctionType=DIRECT_DEALS (or ALL) in servingRestrictions will also exist. Note that this may be nuanced with other contextual restrictions, in which case it may be preferable to read from servingRestrictions directly.',
            }),
          ),
          detectedDomains: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description:
                'Detected domains for this creative. Read-only. This field should not be set in requests.',
            }),
          ),
          filteringReasons: Schema.optionalKey(
            Schema.Struct({
              date: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    'The date in ISO 8601 format for the data. The data is collected from 00:00:00 to 23:59:59 in PST.',
                }),
              ),
              reasons: Schema.optionalKey(
                Schema.Array(
                  Schema.Struct({
                    filteringCount: Schema.optionalKey(
                      Schema.String.annotate({
                        description:
                          'The number of times the creative was filtered for the status. The count is aggregated across all publishers on the exchange.',
                      }),
                    ),
                    filteringStatus: Schema.optionalKey(
                      Schema.Number.check(Schema.isInt32()).annotate({
                        description:
                          'The filtering status code as defined in  creative-status-codes.txt.',
                      }),
                    ),
                  }),
                ).annotate({ description: 'The filtering reasons.' }),
              ),
            }).annotate({
              description:
                'The filtering reasons for the creative. Read-only. This field should not be set in requests.',
            }),
          ),
          height: Schema.optionalKey(
            Schema.Number.check(Schema.isInt32()).annotate({ description: 'Ad height.' }),
          ),
          impressionTrackingUrl: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description: 'The set of urls to be called to record an impression.',
            }),
          ),
          kind: Schema.String.pipe(
            Schema.withDecodingDefault(Effect.succeed('adexchangebuyer#creative')),
          ).annotate({ description: 'Resource type.' }),
          languages: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description:
                'Detected languages for this creative. Read-only. This field should not be set in requests.',
            }),
          ),
          nativeAd: Schema.optionalKey(
            Schema.Struct({
              advertiser: Schema.optionalKey(Schema.String),
              appIcon: Schema.optionalKey(
                Schema.Struct({
                  height: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
                  url: Schema.optionalKey(Schema.String),
                  width: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
                }).annotate({ description: 'The app icon, for app download ads.' }),
              ),
              body: Schema.optionalKey(
                Schema.String.annotate({ description: 'A long description of the ad.' }),
              ),
              callToAction: Schema.optionalKey(
                Schema.String.annotate({
                  description: 'A label for the button that the user is supposed to click.',
                }),
              ),
              clickLinkUrl: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    'The URL that the browser/SDK will load when the user clicks the ad.',
                }),
              ),
              clickTrackingUrl: Schema.optionalKey(
                Schema.String.annotate({ description: 'The URL to use for click tracking.' }),
              ),
              headline: Schema.optionalKey(
                Schema.String.annotate({ description: 'A short title for the ad.' }),
              ),
              image: Schema.optionalKey(
                Schema.Struct({
                  height: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
                  url: Schema.optionalKey(Schema.String),
                  width: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
                }).annotate({ description: 'A large image.' }),
              ),
              impressionTrackingUrl: Schema.optionalKey(
                Schema.Array(Schema.String).annotate({
                  description: 'The URLs are called when the impression is rendered.',
                }),
              ),
              logo: Schema.optionalKey(
                Schema.Struct({
                  height: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
                  url: Schema.optionalKey(Schema.String),
                  width: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
                }).annotate({ description: 'A smaller image, for the advertiser logo.' }),
              ),
              price: Schema.optionalKey(
                Schema.String.annotate({
                  description: 'The price of the promoted app including the currency info.',
                }),
              ),
              starRating: Schema.optionalKey(
                Schema.Number.annotate({
                  description: 'The app rating in the app store. Must be in the range [0-5].',
                }),
              ),
              videoURL: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    'The URL of the XML VAST for a native ad. Note this is a separate field from resource.video_url.',
                }),
              ),
            }).annotate({
              description:
                'If nativeAd is set, HTMLSnippet, videoVastXML, and the videoURL outside of nativeAd should not be set. (The videoURL inside nativeAd can be set.)',
            }),
          ),
          openAuctionStatus: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Top-level open auction status. Read-only. This field should not be set in requests. If disapproved, an entry for auctionType=OPEN_AUCTION (or ALL) in servingRestrictions will also exist. Note that this may be nuanced with other contextual restrictions, in which case it may be preferable to read from ServingRestrictions directly.',
            }),
          ),
          productCategories: Schema.optionalKey(
            Schema.Array(Schema.Number.check(Schema.isInt32())).annotate({
              description:
                'Detected product categories, if any. Each category is represented by an integer as defined in  ad-product-categories.txt. Read-only. This field should not be set in requests.',
            }),
          ),
          restrictedCategories: Schema.optionalKey(
            Schema.Array(Schema.Number.check(Schema.isInt32())).annotate({
              description:
                'All restricted categories for the ads that may be shown from this snippet. Each category is represented by an integer as defined in the  ad-restricted-categories.txt.',
            }),
          ),
          sensitiveCategories: Schema.optionalKey(
            Schema.Array(Schema.Number.check(Schema.isInt32())).annotate({
              description:
                'Detected sensitive categories, if any. Each category is represented by an integer as defined in  ad-sensitive-categories.txt. Read-only. This field should not be set in requests.',
            }),
          ),
          servingRestrictions: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                contexts: Schema.optionalKey(
                  Schema.Array(
                    Schema.Struct({
                      auctionType: Schema.optionalKey(
                        Schema.Array(Schema.String).annotate({
                          description:
                            'Only set when contextType=AUCTION_TYPE. Represents the auction types this restriction applies to.',
                        }),
                      ),
                      contextType: Schema.optionalKey(
                        Schema.String.annotate({
                          description:
                            'The type of context (e.g., location, platform, auction type, SSL-ness).',
                        }),
                      ),
                      geoCriteriaId: Schema.optionalKey(
                        Schema.Array(Schema.Number.check(Schema.isInt32())).annotate({
                          description:
                            'Only set when contextType=LOCATION. Represents the geo criterias this restriction applies to. Impressions are considered to match a context if either the user location or publisher location matches a given geoCriteriaId.',
                        }),
                      ),
                      platform: Schema.optionalKey(
                        Schema.Array(Schema.String).annotate({
                          description:
                            'Only set when contextType=PLATFORM. Represents the platforms this restriction applies to.',
                        }),
                      ),
                    }),
                  ).annotate({ description: 'All known contexts/restrictions.' }),
                ),
                disapprovalReasons: Schema.optionalKey(
                  Schema.Array(
                    Schema.Struct({
                      details: Schema.optionalKey(
                        Schema.Array(Schema.String).annotate({
                          description: 'Additional details about the reason for disapproval.',
                        }),
                      ),
                      reason: Schema.optionalKey(
                        Schema.String.annotate({
                          description: 'The categorized reason for disapproval.',
                        }),
                      ),
                    }),
                  ).annotate({
                    description:
                      'The reasons for disapproval within this restriction, if any. Note that not all disapproval reasons may be categorized, so it is possible for the creative to have a status of DISAPPROVED or CONDITIONALLY_APPROVED with an empty list for disapproval_reasons. In this case, please reach out to your TAM to help debug the issue.',
                  }),
                ),
                reason: Schema.optionalKey(
                  Schema.String.annotate({
                    description:
                      'Why the creative is ineligible to serve in this context (e.g., it has been explicitly disapproved or is pending review).',
                  }),
                ),
              }),
            ).annotate({
              description:
                'The granular status of this ad in specific contexts. A context here relates to where something ultimately serves (for example, a physical location, a platform, an HTTPS vs HTTP request, or the type of auction). Read-only. This field should not be set in requests. See the examples in the Creatives guide for more details.',
            }),
          ),
          vendorType: Schema.optionalKey(
            Schema.Array(Schema.Number.check(Schema.isInt32())).annotate({
              description:
                'List of vendor types for the ads that may be shown from this snippet. Each vendor type is represented by an integer as defined in vendors.txt.',
            }),
          ),
          version: Schema.optionalKey(
            Schema.Number.check(Schema.isInt32()).annotate({
              description:
                'The version for this creative. Read-only. This field should not be set in requests.',
            }),
          ),
          videoURL: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The URL to fetch a video ad. If set, HTMLSnippet, videoVastXML, and nativeAd should not be set. Note, this is different from resource.native_ad.video_url above.',
            }),
          ),
          videoVastXML: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The contents of a VAST document for a video ad. This document should conform to the VAST 2.0 or 3.0 standard. If set, HTMLSnippet, videoURL, and nativeAd and should not be set.',
            }),
          ),
          width: Schema.optionalKey(
            Schema.Number.check(Schema.isInt32()).annotate({ description: 'Ad width.' }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CreativeSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCreativesAccountIdBuyerCreativeId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          alt: Schema.optionalKey(Schema.Literal('json')),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          userIp: Schema.optionalKey(Schema.String),
          accountId: Schema.Number.check(Schema.isInt()),
          buyerCreativeId: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CreativeSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCreativesAccountIdBuyerCreativeIdAddDealDealId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          alt: Schema.optionalKey(Schema.Literal('json')),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          userIp: Schema.optionalKey(Schema.String),
          accountId: Schema.Number.check(Schema.isInt()),
          buyerCreativeId: Schema.String,
          dealId: Schema.String,
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCreativesAccountIdBuyerCreativeIdListDeals: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          alt: Schema.optionalKey(Schema.Literal('json')),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          userIp: Schema.optionalKey(Schema.String),
          accountId: Schema.Number.check(Schema.isInt()),
          buyerCreativeId: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CreativeDealIdsSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCreativesAccountIdBuyerCreativeIdRemoveDealDealId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          alt: Schema.optionalKey(Schema.Literal('json')),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          userIp: Schema.optionalKey(Schema.String),
          accountId: Schema.Number.check(Schema.isInt()),
          buyerCreativeId: Schema.String,
          dealId: Schema.String,
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
