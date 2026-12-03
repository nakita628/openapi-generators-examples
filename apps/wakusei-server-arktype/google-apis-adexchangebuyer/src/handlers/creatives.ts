import { os } from '@orpc/server'
import { type } from 'arktype'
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
      'clickThroughUrl?': type('string[]').describe('The set of destination urls for the snippet.'),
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
              'geoCriteriaId?': type('number.integer >= -2147483648 & number.integer <= 2147483647')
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
      'restrictedCategories?': type('number.integer >= -2147483648 & number.integer <= 2147483647')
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
              'geoCriteriaId?': type('number.integer >= -2147483648 & number.integer <= 2147483647')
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
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
