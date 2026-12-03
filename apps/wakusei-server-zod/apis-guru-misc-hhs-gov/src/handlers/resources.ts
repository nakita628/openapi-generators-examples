import { os } from '@orpc/server'
import * as z from 'zod'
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
    z.object({
      max: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .exactOptional(),
      offset: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .exactOptional(),
      sort: z.string().exactOptional(),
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
  .input(z.object({ id: z.coerce.bigint().pipe(z.int64()) }))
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
    z.object({
      id: z.coerce.bigint().pipe(z.int64()),
      sort: z.string().exactOptional(),
      max: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .exactOptional(),
      offset: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .exactOptional(),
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
    z.object({
      id: z.coerce.bigint().pipe(z.int64()),
      format: z.string(),
      displayMethod: z.string().exactOptional(),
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
    z.object({
      max: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .exactOptional(),
      offset: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .exactOptional(),
      sort: z.string().exactOptional(),
    }),
  )
  .output(z.array(LanguageWrappedSchema))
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
  .input(z.object({ id: z.coerce.bigint().pipe(z.int64()) }))
  .output(z.array(LanguageWrappedSchema))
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
    z.object({
      max: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .exactOptional(),
      offset: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .exactOptional(),
      sort: z.string().exactOptional(),
      order: z.string().exactOptional(),
      mediaTypes: z.string().exactOptional(),
      name: z.string().exactOptional(),
      collectionId: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .exactOptional(),
      nameContains: z.string().exactOptional(),
      descriptionContains: z.string().exactOptional(),
      sourceUrl: z.string().exactOptional(),
      sourceUrlContains: z.string().exactOptional(),
      customThumbnailUrl: z.string().exactOptional(),
      customThumbnailUrlContains: z.string().exactOptional(),
      dateContentAuthored: z.iso.date().exactOptional(),
      dateContentUpdated: z.iso.date().exactOptional(),
      dateContentPublished: z.iso.date().exactOptional(),
      dateContentReviewed: z.iso.date().exactOptional(),
      dateSyndicationCaptured: z.iso.date().exactOptional(),
      dateSyndicationUpdated: z.iso.date().exactOptional(),
      contentAuthoredSinceDate: z.iso.date().exactOptional(),
      contentAuthoredBeforeDate: z.iso.date().exactOptional(),
      contentAuthoredInRange: z.string().exactOptional(),
      contentUpdatedSinceDate: z.iso.date().exactOptional(),
      contentUpdatedBeforeDate: z.iso.date().exactOptional(),
      contentUpdatedInRange: z.string().exactOptional(),
      contentPublishedSinceDate: z.iso.date().exactOptional(),
      contentPublishedBeforeDate: z.iso.date().exactOptional(),
      contentPublishedInRange: z.string().exactOptional(),
      contentReviewedSinceDate: z.iso.date().exactOptional(),
      contentReviewedBeforeDate: z.iso.date().exactOptional(),
      contentReviewedInRange: z.string().exactOptional(),
      syndicationCapturedSinceDate: z.iso.date().exactOptional(),
      syndicationCapturedBeforeDate: z.iso.date().exactOptional(),
      syndicationCapturedInRange: z.string().exactOptional(),
      syndicationUpdatedSinceDate: z.iso.date().exactOptional(),
      syndicationUpdatedBeforeDate: z.iso.date().exactOptional(),
      syndicationUpdatedInRange: z.string().exactOptional(),
      syndicationVisibleSinceDate: z.iso.date().exactOptional(),
      syndicationVisibleBeforeDate: z.iso.date().exactOptional(),
      syndicationVisibleInRange: z.iso.date().exactOptional(),
      languageId: z.coerce.bigint().pipe(z.int64()).exactOptional(),
      languageName: z.string().exactOptional(),
      languageIsoCode: z.string().exactOptional(),
      hash: z.string().exactOptional(),
      hashContains: z.string().exactOptional(),
      sourceId: z.coerce.bigint().pipe(z.int64()).exactOptional(),
      sourceName: z.string().exactOptional(),
      sourceNameContains: z.string().exactOptional(),
      sourceAcronym: z.string().exactOptional(),
      sourceAcronymContains: z.string().exactOptional(),
      tagIds: z.string().exactOptional(),
      restrictToSet: z.string().exactOptional(),
      createdBy: z.string().exactOptional(),
    }),
  )
  .output(z.array(MediaItemWrappedSchema))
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
    z.object({
      sort: z.string().exactOptional(),
      max: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .exactOptional(),
      offset: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .exactOptional(),
    }),
  )
  .output(z.array(MediaItemSchema))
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
    z.object({
      format: z.string(),
      max: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .exactOptional(),
      offset: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .exactOptional(),
    }),
  )
  .output(z.array(MediaItemWrappedSchema))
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
    z.object({
      q: z.string(),
      max: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .exactOptional(),
      offset: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .exactOptional(),
    }),
  )
  .output(z.array(MediaItemWrappedSchema))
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
  .input(z.object({ id: z.coerce.bigint().pipe(z.int64()) }))
  .output(z.array(MediaItemWrappedSchema))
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
    z.object({
      id: z.coerce.bigint().pipe(z.int64()),
      calledByBuild: z.stringbool().exactOptional(),
    }),
  )
  .output(z.string())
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
    z.object({
      id: z.coerce.bigint().pipe(z.int64()),
      flavor: z.string().exactOptional(),
      width: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .exactOptional(),
      height: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .exactOptional(),
      iframeName: z.string().exactOptional(),
      excludeJquery: z.stringbool().default(false).exactOptional(),
      excludeDiv: z.stringbool().default(false).exactOptional(),
      divId: z.string().exactOptional(),
      displayMethod: z.string().exactOptional(),
    }),
  )
  .output(z.string())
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
  .input(z.object({ id: z.coerce.bigint().pipe(z.int64()) }))
  .output(z.object({}))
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
    z.object({
      id: z.coerce.bigint().pipe(z.int64()),
      format: z.string(),
      max: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .exactOptional(),
      offset: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .exactOptional(),
      sort: z.string().exactOptional(),
    }),
  )
  .output(z.array(MediaItemWrappedSchema))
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
    z.object({
      id: z.coerce.bigint().pipe(z.int64()),
      format: z.string(),
      cssClass: z.string().default('syndicate').exactOptional(),
      stripStyles: z.stringbool().default(false).exactOptional(),
      stripScripts: z.stringbool().default(false).exactOptional(),
      stripImages: z.stringbool().default(false).exactOptional(),
      stripBreaks: z.stringbool().default(false).exactOptional(),
      stripClasses: z.stringbool().default(false).exactOptional(),
      'font-size': z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .exactOptional(),
      imageFloat: z.string().exactOptional(),
      imageMargin: z.string().exactOptional(),
      autoplay: z.stringbool().default(true).exactOptional(),
      rel: z.stringbool().default(false).exactOptional(),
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
  .input(z.object({ id: z.coerce.bigint().pipe(z.int64()) }))
  .output(z.object({}))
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
  .input(z.object({ id: z.coerce.bigint().pipe(z.int64()) }))
  .output(
    z.object({
      callback: z.string().exactOptional(),
      meta: MetaSchema.exactOptional(),
      results: z.array(YoutubeMetadataSchema).exactOptional(),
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
  .input(z.object({ format: z.string() }))
  .output(z.array(MediaTypeHolderWrappedSchema))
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
    z.object({
      max: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .exactOptional(),
      offset: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .exactOptional(),
      sort: z.string().exactOptional(),
    }),
  )
  .output(z.array(SourceWrappedSchema))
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
  .input(z.object({ id: z.coerce.bigint().pipe(z.int64()) }))
  .output(z.array(SourceWrappedSchema))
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
    z.object({
      id: z.coerce.bigint().pipe(z.int64()),
      format: z.string(),
      displayMethod: z.string().exactOptional(),
    }),
  )
  .output(z.array(MediaItemWrappedSchema))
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
    z.object({
      format: z.string(),
      sort: z.string().exactOptional(),
      max: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .exactOptional(),
      offset: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .exactOptional(),
      name: z.string().exactOptional(),
      nameContains: z.string().exactOptional(),
      mediaId: z.coerce.bigint().pipe(z.int64()).exactOptional(),
      typeId: z.coerce.bigint().pipe(z.int64()).exactOptional(),
      typeName: z.string().exactOptional(),
    }),
  )
  .output(z.array(TagMarshallerWrappedSchema))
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
  .input(z.object({ format: z.string() }))
  .output(z.array(TagLanguageMarshallerWrappedSchema))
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
  .input(z.object({ format: z.string() }))
  .output(z.array(TagTypeMarshallerWrappedSchema))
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
  .input(z.object({ id: z.coerce.bigint().pipe(z.int64()), format: z.string() }))
  .output(z.array(TagMarshallerWrappedSchema))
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
    z.object({
      id: z.coerce.bigint().pipe(z.int64()),
      format: z.string(),
      sort: z.string().exactOptional(),
      max: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .exactOptional(),
      offset: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .exactOptional(),
    }),
  )
  .output(z.array(MediaItemWrappedSchema))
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
    z.object({
      id: z.coerce.bigint().pipe(z.int64()),
      format: z.string(),
      sort: z.string().exactOptional(),
      max: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .exactOptional(),
      offset: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .exactOptional(),
    }),
  )
  .output(z.array(TagMarshallerWrappedSchema))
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
    z.object({
      id: z.coerce.bigint().pipe(z.int64()),
      format: z.string(),
      displayMethod: z.string().exactOptional(),
    }),
  )
  .output(z.string())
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
    z.object({ id: z.coerce.bigint().pipe(z.int64()), displayMethod: z.string().exactOptional() }),
  )
  .output(z.array(MediaItemWrappedSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
