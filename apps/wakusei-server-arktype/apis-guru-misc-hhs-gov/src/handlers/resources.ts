import { os } from '@orpc/server'
import { type } from 'arktype'
import {
  CampaignWrappedSchema,
  LanguageWrappedSchema,
  MediaItemSchema,
  MediaItemWrappedSchema,
  MediaTypeHolderWrappedSchema,
  MetaSchema,
  SourceWrappedSchema,
  SyndicateMarshallerWrappedSchema,
  TagLanguageMarshallerWrappedSchema,
  TagMarshallerWrappedSchema,
  TagTypeMarshallerWrappedSchema,
  YoutubeMetadataSchema,
} from '../components'

export const getResourcesCampaignsJson = os
  .route({
    method: 'GET',
    path: '/resources/campaigns.json',
    tags: ['campaigns'],
    summary: 'Get Campaigns',
    description: 'Media Listings for a specific campaign',
    successDescription: 'Returns the list of Campaigns.',
  })
  .input(
    type({
      'max?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'offset?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'sort?': type('string'),
    }),
  )
  .output(CampaignWrappedSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getResourcesCampaignsIdJson = os
  .route({
    method: 'GET',
    path: '/resources/campaigns/{id}.json',
    tags: ['campaigns'],
    summary: 'Get Campaign by ID',
    description: 'Information about a specific campaign',
    successDescription: "Returns the Campaign identified by the 'id'.",
  })
  .input(
    type({
      id: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
    }),
  )
  .output(CampaignWrappedSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getResourcesCampaignsIdMediaJson = os
  .route({
    method: 'GET',
    path: '/resources/campaigns/{id}/media.json',
    tags: ['campaigns'],
    summary: 'Get MediaItems by Campaign ID',
    description: 'Campaign Listings',
    successDescription: "Returns the list of MediaItems for the Campaign identified by the 'id'.",
  })
  .input(
    type({
      id: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      'sort?': type('string'),
      'max?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'offset?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    }),
  )
  .output(MediaItemWrappedSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getResourcesCampaignsIdSyndicateFormat = os
  .route({
    method: 'GET',
    path: '/resources/campaigns/{id}/syndicate.{format}',
    tags: ['campaigns'],
    summary: 'Get MediaItems for Campaign',
    description: 'MediaItem',
    successDescription:
      "Renders the list of MediaItems associated with the Tag identified by the 'id'.",
  })
  .input(
    type({
      id: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      format: type('string'),
      'displayMethod?': type('string'),
    }),
  )
  .output(SyndicateMarshallerWrappedSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getResourcesLanguagesJson = os
  .route({
    method: 'GET',
    path: '/resources/languages.json',
    tags: ['languages'],
    summary: 'Get Languages',
    description: 'Language Listings',
    successDescription: 'Returns the list Languages.',
  })
  .input(
    type({
      'max?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'offset?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'sort?': type('string'),
    }),
  )
  .output(type(LanguageWrappedSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getResourcesLanguagesIdJson = os
  .route({
    method: 'GET',
    path: '/resources/languages/{id}.json',
    tags: ['languages'],
    summary: 'Get Language by ID',
    description: 'Information about a specific language',
    successDescription: "Returns the Language identified by the 'id'.",
  })
  .input(
    type({
      id: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
    }),
  )
  .output(type(LanguageWrappedSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getResourcesMediaJson = os
  .route({
    method: 'GET',
    path: '/resources/media.json',
    tags: ['media'],
    summary: 'Get MediaItems',
    description: 'Media Items Listings',
    successDescription: 'Returns the list of MediaItems matching the specified query parameters.',
  })
  .input(
    type({
      'max?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'offset?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'sort?': type('string'),
      'order?': type('string'),
      'mediaTypes?': type('string'),
      'name?': type('string'),
      'collectionId?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'nameContains?': type('string'),
      'descriptionContains?': type('string'),
      'sourceUrl?': type('string'),
      'sourceUrlContains?': type('string'),
      'customThumbnailUrl?': type('string'),
      'customThumbnailUrlContains?': type('string'),
      'dateContentAuthored?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'dateContentUpdated?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'dateContentPublished?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'dateContentReviewed?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'dateSyndicationCaptured?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'dateSyndicationUpdated?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'contentAuthoredSinceDate?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'contentAuthoredBeforeDate?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'contentAuthoredInRange?': type('string'),
      'contentUpdatedSinceDate?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'contentUpdatedBeforeDate?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'contentUpdatedInRange?': type('string'),
      'contentPublishedSinceDate?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'contentPublishedBeforeDate?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'contentPublishedInRange?': type('string'),
      'contentReviewedSinceDate?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'contentReviewedBeforeDate?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'contentReviewedInRange?': type('string'),
      'syndicationCapturedSinceDate?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'syndicationCapturedBeforeDate?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'syndicationCapturedInRange?': type('string'),
      'syndicationUpdatedSinceDate?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'syndicationUpdatedBeforeDate?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'syndicationUpdatedInRange?': type('string'),
      'syndicationVisibleSinceDate?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'syndicationVisibleBeforeDate?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'syndicationVisibleInRange?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'languageId?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      'languageName?': type('string'),
      'languageIsoCode?': type('string'),
      'hash?': type('string'),
      'hashContains?': type('string'),
      'sourceId?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      'sourceName?': type('string'),
      'sourceNameContains?': type('string'),
      'sourceAcronym?': type('string'),
      'sourceAcronymContains?': type('string'),
      'tagIds?': type('string'),
      'restrictToSet?': type('string'),
      'createdBy?': type('string'),
    }),
  )
  .output(type(MediaItemWrappedSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getResourcesMediaFeaturedJson = os
  .route({
    method: 'GET',
    path: '/resources/media/featured.json',
    tags: ['media'],
    summary: 'Get the list of featured content in the syndication system',
    description: 'Get the list of featured content in the syndication system',
    successDescription: 'Get the list of featured content in the syndication system',
  })
  .input(
    type({
      'sort?': type('string'),
      'max?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'offset?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    }),
  )
  .output(type(MediaItemSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getResourcesMediaMostPopularMediaFormat = os
  .route({
    method: 'GET',
    path: '/resources/media/mostPopularMedia.{format}',
    tags: ['media'],
    summary: 'Get MediaItems by popularity',
    description: 'Get the media with the highest ratings.',
    successDescription: 'Returns the list of MediaItems with the highest ratings.',
  })
  .input(
    type({
      format: type('string'),
      'max?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'offset?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    }),
  )
  .output(type(MediaItemWrappedSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getResourcesMediaSearchResultsJson = os
  .route({
    method: 'GET',
    path: '/resources/media/searchResults.json',
    tags: ['media'],
    summary: 'Get MediaItems by search query',
    description: 'Full search',
    successDescription:
      "Returns the list of MediaItems matching the search query 'q'.<p>Please enter keyword or URL in search query 'q'.",
  })
  .input(
    type({
      q: type('string'),
      'max?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'offset?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    }),
  )
  .output(type(MediaItemWrappedSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getResourcesMediaIdJson = os
  .route({
    method: 'GET',
    path: '/resources/media/{id}.json',
    tags: ['media'],
    summary: 'Get MediaItem by ID',
    description: 'Information about a specific media item',
    successDescription: "Returns the MediaItem identified by the 'id'.",
  })
  .input(
    type({
      id: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
    }),
  )
  .output(type(MediaItemWrappedSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getResourcesMediaIdContent = os
  .route({
    method: 'GET',
    path: '/resources/media/{id}/content',
    tags: ['media'],
    summary: 'Get content for MediaItem',
    description: 'The actual media content (html, image, etc...)',
    successDescription:
      "Returns the raw content (html, image, etc...) for the MediaItem identified by the 'id'.",
  })
  .input(
    type({
      id: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      'calledByBuild?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    }),
  )
  .output(type('string'))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getResourcesMediaIdEmbedJson = os
  .route({
    method: 'GET',
    path: '/resources/media/{id}/embed.json',
    tags: ['media'],
    summary: 'Get embed code for MediaItem',
    description:
      'Get the javascript or iframe embed code for this item (to embed it on a web page).',
    successDescription:
      "Returns the javascript or iframe embed code for the MediaItem identified by 'id'.",
  })
  .input(
    type({
      id: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      'flavor?': type('string'),
      'width?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'height?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'iframeName?': type('string'),
      'excludeJquery?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'excludeDiv?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'divId?': type('string'),
      'displayMethod?': type('string'),
    }),
  )
  .output(type('string'))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getResourcesMediaIdPreviewJpg = os
  .route({
    method: 'GET',
    path: '/resources/media/{id}/preview.jpg',
    tags: ['media'],
    summary: 'Get Tag by ID',
    description: 'Get the jpg preview of the content item where applicable.',
    successDescription:
      "Returns the JPG preview, where applicable, for the MediaItem identified by the 'id'.",
  })
  .input(
    type({
      id: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
    }),
  )
  .output(type({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getResourcesMediaIdRelatedMediaFormat = os
  .route({
    method: 'GET',
    path: '/resources/media/{id}/relatedMedia.{format}',
    tags: ['media'],
    summary: 'Get related MediaItems by ID',
    description: 'Get the media related to the current media item.',
    successDescription:
      "Returns the list of MediaItems related to the MediaItem identified by the 'id'.",
  })
  .input(
    type({
      id: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      format: type('string'),
      'max?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'offset?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'sort?': type('string'),
    }),
  )
  .output(type(MediaItemWrappedSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getResourcesMediaIdSyndicateFormat = os
  .route({
    method: 'GET',
    path: '/resources/media/{id}/syndicate.{format}',
    tags: ['media'],
    summary: 'Get syndicated content for MediaItem',
    description: 'Get syndicated content.',
    successDescription:
      "Returns the syndicated content for a given MediaItem in the specified 'format' (HTML or JSON).",
  })
  .input(
    type({
      id: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      format: type('string'),
      'cssClass?': type('string'),
      'stripStyles?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'stripScripts?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'stripImages?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'stripBreaks?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'stripClasses?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'font-size?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'imageFloat?': type('string'),
      'imageMargin?': type('string'),
      'autoplay?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'rel?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    }),
  )
  .output(SyndicateMarshallerWrappedSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getResourcesMediaIdThumbnailJpg = os
  .route({
    method: 'GET',
    path: '/resources/media/{id}/thumbnail.jpg',
    tags: ['media'],
    summary: 'Get JPG thumbnail for MediaItem',
    description: 'Get the jpg thumbnail of the content item where applicable.',
    successDescription:
      "Returns the JPG thumbnail, where applicable, for the MediaItem identified by the 'id'.",
  })
  .input(
    type({
      id: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
    }),
  )
  .output(type({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getResourcesMediaIdYoutubeMetaDataJson = os
  .route({
    method: 'GET',
    path: '/resources/media/{id}/youtubeMetaData.json',
    tags: ['media'],
    summary: 'Get Youtube metadata for MediaItem',
    description: 'Youtube meta-data for a video item.',
    successDescription:
      "Returns the Youtube metadata, where applicable, for the MediaItem identified by the 'id'.",
  })
  .input(
    type({
      id: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
    }),
  )
  .output(
    type({
      'callback?': 'string',
      'meta?': MetaSchema,
      'results?': type(YoutubeMetadataSchema).array(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getResourcesMediaTypesFormat = os
  .route({
    method: 'GET',
    path: '/resources/mediaTypes.{format}',
    tags: ['mediaTypes'],
    summary: 'Get MediaTypes',
    description: 'Information about media types',
    successDescription: 'Returns the list of available MediaTypes.',
  })
  .input(type({ format: type('string') }))
  .output(type(MediaTypeHolderWrappedSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getResourcesSourcesJson = os
  .route({
    method: 'GET',
    path: '/resources/sources.json',
    tags: ['sources'],
    summary: 'Get Sources',
    description: 'Source Listings',
    successDescription: 'Returns the list of Sources.',
  })
  .input(
    type({
      'max?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'offset?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'sort?': type('string'),
    }),
  )
  .output(type(SourceWrappedSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getResourcesSourcesIdJson = os
  .route({
    method: 'GET',
    path: '/resources/sources/{id}.json',
    tags: ['sources'],
    summary: 'Get Source by ID',
    description: 'Information about a specific source.',
    successDescription: "Returns the Source identified by the 'id'.",
  })
  .input(
    type({
      id: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
    }),
  )
  .output(type(SourceWrappedSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getResourcesSourcesIdSyndicateFormat = os
  .route({
    method: 'GET',
    path: '/resources/sources/{id}/syndicate.{format}',
    tags: ['sources'],
    summary: 'Get MediaItems for Source',
    description: 'MediaItem',
    successDescription:
      "Renders the list of MediaItems associated with the Source identified by the 'id'.",
  })
  .input(
    type({
      id: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      format: type('string'),
      'displayMethod?': type('string'),
    }),
  )
  .output(type(MediaItemWrappedSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getResourcesTagsFormat = os
  .route({
    method: 'GET',
    path: '/resources/tags.{format}',
    tags: ['tags'],
    summary: 'Get Tags',
    description: 'List of Tags',
    successDescription:
      "Returns the list of Tags matching the specified query parameters in the specified 'format'.",
  })
  .input(
    type({
      format: type('string'),
      'sort?': type('string'),
      'max?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'offset?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'name?': type('string'),
      'nameContains?': type('string'),
      'mediaId?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      'typeId?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      'typeName?': type('string'),
    }),
  )
  .output(type(TagMarshallerWrappedSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getResourcesTagsTagLanguagesFormat = os
  .route({
    method: 'GET',
    path: '/resources/tags/tagLanguages.{format}',
    tags: ['tags'],
    summary: 'Get TagLanguages',
    description: 'List of Tag Languages',
    successDescription: 'Returns the list of TagLanguages',
  })
  .input(type({ format: type('string') }))
  .output(type(TagLanguageMarshallerWrappedSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getResourcesTagsTagTypesFormat = os
  .route({
    method: 'GET',
    path: '/resources/tags/tagTypes.{format}',
    tags: ['tags'],
    summary: 'Get MediaItems for Tag',
    description: 'List of Types',
    successDescription:
      "Renders the list of MediaItems associated with the Tag identified by the 'id'.",
  })
  .input(type({ format: type('string') }))
  .output(type(TagTypeMarshallerWrappedSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getResourcesTagsIdFormat = os
  .route({
    method: 'GET',
    path: '/resources/tags/{id}.{format}',
    tags: ['tags'],
    summary: 'Get Tag by ID',
    description: 'Information about a specific tag',
    successDescription: "Returns the Tag identified by the 'id' in the specified 'format'.",
  })
  .input(
    type({
      id: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      format: type('string'),
    }),
  )
  .output(type(TagMarshallerWrappedSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getResourcesTagsIdMediaFormat = os
  .route({
    method: 'GET',
    path: '/resources/tags/{id}/media.{format}',
    tags: ['tags'],
    summary: 'Get MediaItems for Tag',
    description: 'MediaItem',
    successDescription:
      "Returns the list of MediaItems associated with the Tag identified by the 'id'.",
  })
  .input(
    type({
      id: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      format: type('string'),
      'sort?': type('string'),
      'max?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'offset?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    }),
  )
  .output(type(MediaItemWrappedSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getResourcesTagsIdRelatedFormat = os
  .route({
    method: 'GET',
    path: '/resources/tags/{id}/related.{format}',
    tags: ['tags'],
    summary: 'Get related Tags by ID',
    description: 'Information about related tags to a specific tag',
    successDescription:
      "Returns the list of Tags related to the Tag identified by the 'id' in the specified format.",
  })
  .input(
    type({
      id: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      format: type('string'),
      'sort?': type('string'),
      'max?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'offset?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    }),
  )
  .output(type(TagMarshallerWrappedSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getResourcesTagsIdSyndicateFormat = os
  .route({
    method: 'GET',
    path: '/resources/tags/{id}/syndicate.{format}',
    tags: ['tags'],
    summary: 'Get MediaItems for Tag',
    description: 'MediaItem',
    successDescription:
      "Renders the list of MediaItems associated with the Tag identified by the 'id'.",
  })
  .input(
    type({
      id: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      format: type('string'),
      'displayMethod?': type('string'),
    }),
  )
  .output(type('string'))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getResourcesUserMediaListsIdJson = os
  .route({
    method: 'GET',
    path: '/resources/userMediaLists/{id}.json',
    tags: ['userMediaLists'],
    summary: 'Get UserMediaList by ID',
    description: 'Get a specific user media list.',
    successDescription: "Get a specific user media list by 'id'.",
  })
  .input(
    type({
      id: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      'displayMethod?': type('string'),
    }),
  )
  .output(type(MediaItemWrappedSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })
