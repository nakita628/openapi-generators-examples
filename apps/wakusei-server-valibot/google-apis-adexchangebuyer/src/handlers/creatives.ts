import { os } from '@orpc/server'
import * as v from 'valibot'
import { CreativeDealIdsSchema, CreativeSchema, CreativesListSchema } from '../components'

export const getCreatives = os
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
  .output(CreativesListSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postCreatives = os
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
          v.array(v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647))),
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
        v.pipe(v.array(v.string()), v.description('The set of destination urls for the snippet.')),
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
        v.pipe(v.optional(v.string(), 'adexchangebuyer#creative'), v.description('Resource type.')),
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
          v.array(v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647))),
          v.description(
            'Detected product categories, if any. Each category is represented by an integer as defined in  ad-product-categories.txt. Read-only. This field should not be set in requests.',
          ),
        ),
      ),
      restrictedCategories: v.optional(
        v.pipe(
          v.array(v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647))),
          v.description(
            'All restricted categories for the ads that may be shown from this snippet. Each category is represented by an integer as defined in the  ad-restricted-categories.txt.',
          ),
        ),
      ),
      sensitiveCategories: v.optional(
        v.pipe(
          v.array(v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647))),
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
          v.array(v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647))),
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
  .output(CreativeSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getCreativesAccountIdBuyerCreativeId = os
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
  .output(CreativeSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postCreativesAccountIdBuyerCreativeIdAddDealDealId = os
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
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getCreativesAccountIdBuyerCreativeIdListDeals = os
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
  .output(CreativeDealIdsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postCreativesAccountIdBuyerCreativeIdRemoveDealDealId = os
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
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
