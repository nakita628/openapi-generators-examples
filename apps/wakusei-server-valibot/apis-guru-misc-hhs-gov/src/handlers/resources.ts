import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      max: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      ),
      offset: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      ),
      sort: v.optional(v.string()),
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
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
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
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      sort: v.optional(v.string()),
      max: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      ),
      offset: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      ),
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
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      format: v.string(),
      displayMethod: v.optional(v.string()),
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
    v.object({
      max: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      ),
      offset: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      ),
      sort: v.optional(v.string()),
    }),
  )
  .output(v.array(LanguageWrappedSchema))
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
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
    }),
  )
  .output(v.array(LanguageWrappedSchema))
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
    v.object({
      max: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      ),
      offset: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      ),
      sort: v.optional(v.string()),
      order: v.optional(v.string()),
      mediaTypes: v.optional(v.string()),
      name: v.optional(v.string()),
      collectionId: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      ),
      nameContains: v.optional(v.string()),
      descriptionContains: v.optional(v.string()),
      sourceUrl: v.optional(v.string()),
      sourceUrlContains: v.optional(v.string()),
      customThumbnailUrl: v.optional(v.string()),
      customThumbnailUrlContains: v.optional(v.string()),
      dateContentAuthored: v.optional(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
      ),
      dateContentUpdated: v.optional(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
      ),
      dateContentPublished: v.optional(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
      ),
      dateContentReviewed: v.optional(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
      ),
      dateSyndicationCaptured: v.optional(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
      ),
      dateSyndicationUpdated: v.optional(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
      ),
      contentAuthoredSinceDate: v.optional(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
      ),
      contentAuthoredBeforeDate: v.optional(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
      ),
      contentAuthoredInRange: v.optional(v.string()),
      contentUpdatedSinceDate: v.optional(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
      ),
      contentUpdatedBeforeDate: v.optional(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
      ),
      contentUpdatedInRange: v.optional(v.string()),
      contentPublishedSinceDate: v.optional(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
      ),
      contentPublishedBeforeDate: v.optional(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
      ),
      contentPublishedInRange: v.optional(v.string()),
      contentReviewedSinceDate: v.optional(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
      ),
      contentReviewedBeforeDate: v.optional(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
      ),
      contentReviewedInRange: v.optional(v.string()),
      syndicationCapturedSinceDate: v.optional(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
      ),
      syndicationCapturedBeforeDate: v.optional(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
      ),
      syndicationCapturedInRange: v.optional(v.string()),
      syndicationUpdatedSinceDate: v.optional(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
      ),
      syndicationUpdatedBeforeDate: v.optional(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
      ),
      syndicationUpdatedInRange: v.optional(v.string()),
      syndicationVisibleSinceDate: v.optional(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
      ),
      syndicationVisibleBeforeDate: v.optional(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
      ),
      syndicationVisibleInRange: v.optional(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
      ),
      languageId: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      ),
      languageName: v.optional(v.string()),
      languageIsoCode: v.optional(v.string()),
      hash: v.optional(v.string()),
      hashContains: v.optional(v.string()),
      sourceId: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      ),
      sourceName: v.optional(v.string()),
      sourceNameContains: v.optional(v.string()),
      sourceAcronym: v.optional(v.string()),
      sourceAcronymContains: v.optional(v.string()),
      tagIds: v.optional(v.string()),
      restrictToSet: v.optional(v.string()),
      createdBy: v.optional(v.string()),
    }),
  )
  .output(v.array(MediaItemWrappedSchema))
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
    v.object({
      sort: v.optional(v.string()),
      max: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      ),
      offset: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      ),
    }),
  )
  .output(v.array(MediaItemSchema))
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
    v.object({
      format: v.string(),
      max: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      ),
      offset: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      ),
    }),
  )
  .output(v.array(MediaItemWrappedSchema))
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
    v.object({
      q: v.string(),
      max: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      ),
      offset: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      ),
    }),
  )
  .output(v.array(MediaItemWrappedSchema))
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
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
    }),
  )
  .output(v.array(MediaItemWrappedSchema))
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
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      calledByBuild: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
    }),
  )
  .output(v.string())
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
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      flavor: v.optional(v.string()),
      width: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      ),
      height: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      ),
      iframeName: v.optional(v.string()),
      excludeJquery: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      ),
      excludeDiv: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      ),
      divId: v.optional(v.string()),
      displayMethod: v.optional(v.string()),
    }),
  )
  .output(v.string())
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
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
    }),
  )
  .output(v.object({}))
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
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      format: v.string(),
      max: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      ),
      offset: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      ),
      sort: v.optional(v.string()),
    }),
  )
  .output(v.array(MediaItemWrappedSchema))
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
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      format: v.string(),
      cssClass: v.optional(v.optional(v.string(), 'syndicate')),
      stripStyles: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      ),
      stripScripts: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      ),
      stripImages: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      ),
      stripBreaks: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      ),
      stripClasses: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      ),
      'font-size': v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      ),
      imageFloat: v.optional(v.string()),
      imageMargin: v.optional(v.string()),
      autoplay: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
      ),
      rel: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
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
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
    }),
  )
  .output(v.object({}))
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
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
    }),
  )
  .output(
    v.partial(
      v.object({ callback: v.string(), meta: MetaSchema, results: v.array(YoutubeMetadataSchema) }),
    ),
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
  .input(v.object({ format: v.string() }))
  .output(v.array(MediaTypeHolderWrappedSchema))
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
    v.object({
      max: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      ),
      offset: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      ),
      sort: v.optional(v.string()),
    }),
  )
  .output(v.array(SourceWrappedSchema))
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
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
    }),
  )
  .output(v.array(SourceWrappedSchema))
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
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      format: v.string(),
      displayMethod: v.optional(v.string()),
    }),
  )
  .output(v.array(MediaItemWrappedSchema))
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
    v.object({
      format: v.string(),
      sort: v.optional(v.string()),
      max: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      ),
      offset: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      ),
      name: v.optional(v.string()),
      nameContains: v.optional(v.string()),
      mediaId: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      ),
      typeId: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      ),
      typeName: v.optional(v.string()),
    }),
  )
  .output(v.array(TagMarshallerWrappedSchema))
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
  .input(v.object({ format: v.string() }))
  .output(v.array(TagLanguageMarshallerWrappedSchema))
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
  .input(v.object({ format: v.string() }))
  .output(v.array(TagTypeMarshallerWrappedSchema))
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
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      format: v.string(),
    }),
  )
  .output(v.array(TagMarshallerWrappedSchema))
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
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      format: v.string(),
      sort: v.optional(v.string()),
      max: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      ),
      offset: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      ),
    }),
  )
  .output(v.array(MediaItemWrappedSchema))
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
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      format: v.string(),
      sort: v.optional(v.string()),
      max: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      ),
      offset: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      ),
    }),
  )
  .output(v.array(TagMarshallerWrappedSchema))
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
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      format: v.string(),
      displayMethod: v.optional(v.string()),
    }),
  )
  .output(v.string())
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
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      displayMethod: v.optional(v.string()),
    }),
  )
  .output(v.array(MediaItemWrappedSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
