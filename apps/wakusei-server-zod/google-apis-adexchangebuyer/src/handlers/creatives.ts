import { os } from '@orpc/server'
import * as z from 'zod'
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
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(1000),
        )
        .exactOptional(),
      openAuctionStatusFilter: z
        .enum(['approved', 'conditionally_approved', 'disapproved', 'not_checked'])
        .exactOptional(),
      pageToken: z.string().exactOptional(),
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
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
