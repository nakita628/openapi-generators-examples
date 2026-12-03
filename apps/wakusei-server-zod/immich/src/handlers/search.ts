import { os } from '@orpc/server'
import * as z from 'zod'
import {
  AssetOrderSchema,
  AssetResponseDtoSchema,
  AssetTypeEnumSchema,
  AssetVisibilitySchema,
  PersonResponseDtoSchema,
  PlacesResponseDtoSchema,
  RandomSearchDtoSchema,
  SearchExploreResponseDtoSchema,
  SearchFilterSchema,
  SearchOrderSchema,
  SearchResponseDtoSchema,
  SearchStatisticsResponseDtoSchema,
  SearchSuggestionTypeSchema,
  SmartSearchDtoSchema,
  StatisticsSearchDtoSchema,
} from '../components'

export const getSearchCities = os
  .route({
    method: 'GET',
    path: '/search/cities',
    tags: ['Search'],
    summary: 'Retrieve assets by city',
    description:
      'Retrieve a list of assets with each asset belonging to a different city. This endpoint is used on the places pages to show a single thumbnail for each city the user has assets in.',
  })
  .output(z.array(AssetResponseDtoSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSearchExplore = os
  .route({
    method: 'GET',
    path: '/search/explore',
    tags: ['Search'],
    summary: 'Retrieve explore data',
    description: 'Retrieve data for the explore section, such as popular people and places.',
  })
  .output(z.array(SearchExploreResponseDtoSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postSearchLargeAssets = os
  .route({
    method: 'POST',
    path: '/search/large-assets',
    tags: ['Search', 'Deprecated'],
    summary: 'Search large assets',
    description: 'Search for assets that are considered large based on specified criteria.',
    deprecated: true,
  })
  .input(
    z.object({
      albumIds: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(
            z
              .uuid()
              .regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
              ),
          ),
        )
        .exactOptional(),
      city: z.string().nullable().exactOptional(),
      country: z.string().nullable().exactOptional(),
      createdAfter: z.iso
        .datetime({ offset: true })
        .regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        )
        .meta({ examples: ['2024-01-01T00:00:00.000Z'] })
        .exactOptional(),
      createdBefore: z.iso
        .datetime({ offset: true })
        .regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        )
        .meta({ examples: ['2024-01-01T00:00:00.000Z'] })
        .exactOptional(),
      isEncoded: z.stringbool().exactOptional(),
      isFavorite: z.stringbool().exactOptional(),
      isMotion: z.stringbool().exactOptional(),
      isNotInAlbum: z.stringbool().exactOptional(),
      isOffline: z.stringbool().exactOptional(),
      lensModel: z.string().nullable().exactOptional(),
      libraryId: z
        .uuid()
        .regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
        )
        .nullable()
        .exactOptional(),
      make: z.string().nullable().exactOptional(),
      minFileSize: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(0).max(9007199254740991),
        )
        .exactOptional(),
      model: z.string().nullable().exactOptional(),
      ocr: z.string().exactOptional(),
      personIds: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(
            z
              .uuid()
              .regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
              ),
          ),
        )
        .exactOptional(),
      rating: z
        .preprocess(
          (val) => (val === 'null' ? null : val),
          z
            .preprocess(
              (val) =>
                typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
              z.number().int().min(1).max(5),
            )
            .nullable(),
        )
        .exactOptional(),
      size: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(1000),
        )
        .default(250)
        .exactOptional(),
      state: z.string().nullable().exactOptional(),
      tagIds: z
        .preprocess(
          (val) => (val === 'null' ? null : val),
          z
            .preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(
                z
                  .uuid()
                  .regex(
                    /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
                  ),
              ),
            )
            .nullable(),
        )
        .exactOptional(),
      takenAfter: z.iso
        .datetime({ offset: true })
        .regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        )
        .meta({ examples: ['2024-01-01T00:00:00.000Z'] })
        .exactOptional(),
      takenBefore: z.iso
        .datetime({ offset: true })
        .regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        )
        .meta({ examples: ['2024-01-01T00:00:00.000Z'] })
        .exactOptional(),
      trashedAfter: z.iso
        .datetime({ offset: true })
        .regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        )
        .meta({ examples: ['2024-01-01T00:00:00.000Z'] })
        .exactOptional(),
      trashedBefore: z.iso
        .datetime({ offset: true })
        .regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        )
        .meta({ examples: ['2024-01-01T00:00:00.000Z'] })
        .exactOptional(),
      type: AssetTypeEnumSchema.exactOptional(),
      updatedAfter: z.iso
        .datetime({ offset: true })
        .regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        )
        .meta({ examples: ['2024-01-01T00:00:00.000Z'] })
        .exactOptional(),
      updatedBefore: z.iso
        .datetime({ offset: true })
        .regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        )
        .meta({ examples: ['2024-01-01T00:00:00.000Z'] })
        .exactOptional(),
      visibility: AssetVisibilitySchema.exactOptional(),
      withDeleted: z.stringbool().exactOptional(),
      withExif: z.stringbool().exactOptional(),
    }),
  )
  .output(z.array(AssetResponseDtoSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postSearchMetadata = os
  .route({
    method: 'POST',
    path: '/search/metadata',
    tags: ['Search'],
    summary: 'Search assets by metadata',
    description: 'Search for assets based on various metadata criteria.',
  })
  .input(
    z.object({
      key: z.string().exactOptional(),
      slug: z.string().exactOptional(),
      albumIds: z
        .array(
          z
            .uuid()
            .regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
            ),
        )
        .meta({ description: 'Filter by album IDs', deprecated: true })
        .exactOptional(),
      checksum: z
        .string()
        .meta({ description: 'Filter by file checksum', deprecated: true })
        .exactOptional(),
      city: z
        .string()
        .nullable()
        .meta({ description: 'Filter by city name', deprecated: true })
        .exactOptional(),
      country: z
        .string()
        .nullable()
        .meta({ description: 'Filter by country name', deprecated: true })
        .exactOptional(),
      createdAfter: z.iso
        .datetime({ offset: true })
        .regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        )
        .meta({
          description: 'Filter by creation date (after)',
          examples: ['2024-01-01T00:00:00.000Z'],
          deprecated: true,
        })
        .exactOptional(),
      createdBefore: z.iso
        .datetime({ offset: true })
        .regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        )
        .meta({
          description: 'Filter by creation date (before)',
          examples: ['2024-01-01T00:00:00.000Z'],
          deprecated: true,
        })
        .exactOptional(),
      cursor: z
        .string()
        .min(1)
        .meta({ description: 'Cursor for the next page of results' })
        .exactOptional(),
      description: z
        .string()
        .meta({ description: 'Filter by description text', deprecated: true })
        .exactOptional(),
      encodedVideoPath: z
        .string()
        .meta({ description: 'Filter by encoded video file path', deprecated: true })
        .exactOptional(),
      filter: SearchFilterSchema.exactOptional(),
      id: z
        .uuid()
        .regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
        )
        .meta({ description: 'Filter by asset ID', deprecated: true })
        .exactOptional(),
      isEncoded: z
        .boolean()
        .meta({ description: 'Filter by encoded status', deprecated: true })
        .exactOptional(),
      isFavorite: z
        .boolean()
        .meta({ description: 'Filter by favorite status', deprecated: true })
        .exactOptional(),
      isMotion: z
        .boolean()
        .meta({ description: 'Filter by motion photo status', deprecated: true })
        .exactOptional(),
      isNotInAlbum: z
        .boolean()
        .meta({ description: 'Filter assets not in any album', deprecated: true })
        .exactOptional(),
      isOffline: z
        .boolean()
        .meta({ description: 'Filter by offline status', deprecated: true })
        .exactOptional(),
      lensModel: z
        .string()
        .nullable()
        .meta({ description: 'Filter by lens model', deprecated: true })
        .exactOptional(),
      libraryId: z
        .uuid()
        .regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
        )
        .nullable()
        .meta({ description: 'Library ID to filter by', deprecated: true })
        .exactOptional(),
      make: z
        .string()
        .nullable()
        .meta({ description: 'Filter by camera make', deprecated: true })
        .exactOptional(),
      model: z
        .string()
        .nullable()
        .meta({ description: 'Filter by camera model', deprecated: true })
        .exactOptional(),
      ocr: z
        .string()
        .meta({ description: 'Filter by OCR text content', deprecated: true })
        .exactOptional(),
      order: AssetOrderSchema.exactOptional(),
      orderBy: SearchOrderSchema.exactOptional(),
      originalFileName: z
        .string()
        .meta({ description: 'Filter by original file name', deprecated: true })
        .exactOptional(),
      originalPath: z
        .string()
        .meta({ description: 'Filter by original file path', deprecated: true })
        .exactOptional(),
      page: z
        .int()
        .min(1)
        .max(9007199254740991)
        .meta({ description: 'Page number', deprecated: true })
        .exactOptional(),
      personIds: z
        .array(
          z
            .uuid()
            .regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
            ),
        )
        .meta({ description: 'Filter by person IDs', deprecated: true })
        .exactOptional(),
      previewPath: z
        .string()
        .meta({ description: 'Filter by preview file path', deprecated: true })
        .exactOptional(),
      rating: z
        .int()
        .min(1)
        .max(5)
        .nullable()
        .meta({ description: 'Filter by rating [1-5], or null for unrated', deprecated: true })
        .exactOptional(),
      size: z
        .int()
        .min(1)
        .max(1000)
        .default(250)
        .meta({ description: 'Number of results to return' })
        .exactOptional(),
      state: z
        .string()
        .nullable()
        .meta({ description: 'Filter by state/province name', deprecated: true })
        .exactOptional(),
      tagIds: z
        .array(
          z
            .uuid()
            .regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
            ),
        )
        .nullable()
        .meta({ description: 'Filter by tag IDs', deprecated: true })
        .exactOptional(),
      takenAfter: z.iso
        .datetime({ offset: true })
        .regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        )
        .meta({
          description: 'Filter by taken date (after)',
          examples: ['2024-01-01T00:00:00.000Z'],
          deprecated: true,
        })
        .exactOptional(),
      takenBefore: z.iso
        .datetime({ offset: true })
        .regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        )
        .meta({
          description: 'Filter by taken date (before)',
          examples: ['2024-01-01T00:00:00.000Z'],
          deprecated: true,
        })
        .exactOptional(),
      thumbnailPath: z
        .string()
        .meta({ description: 'Filter by thumbnail file path', deprecated: true })
        .exactOptional(),
      trashedAfter: z.iso
        .datetime({ offset: true })
        .regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        )
        .meta({
          description: 'Filter by trash date (after)',
          examples: ['2024-01-01T00:00:00.000Z'],
          deprecated: true,
        })
        .exactOptional(),
      trashedBefore: z.iso
        .datetime({ offset: true })
        .regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        )
        .meta({
          description: 'Filter by trash date (before)',
          examples: ['2024-01-01T00:00:00.000Z'],
          deprecated: true,
        })
        .exactOptional(),
      type: AssetTypeEnumSchema.exactOptional(),
      updatedAfter: z.iso
        .datetime({ offset: true })
        .regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        )
        .meta({
          description: 'Filter by update date (after)',
          examples: ['2024-01-01T00:00:00.000Z'],
          deprecated: true,
        })
        .exactOptional(),
      updatedBefore: z.iso
        .datetime({ offset: true })
        .regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        )
        .meta({
          description: 'Filter by update date (before)',
          examples: ['2024-01-01T00:00:00.000Z'],
          deprecated: true,
        })
        .exactOptional(),
      visibility: AssetVisibilitySchema.exactOptional(),
      withDeleted: z
        .boolean()
        .meta({ description: 'Include deleted assets', deprecated: true })
        .exactOptional(),
      withExif: z.boolean().meta({ description: 'Include EXIF data in response' }).exactOptional(),
      withPeople: z
        .boolean()
        .meta({ description: 'Include people data in response' })
        .exactOptional(),
      withStacked: z.boolean().meta({ description: 'Include stacked assets' }).exactOptional(),
    }),
  )
  .output(SearchResponseDtoSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSearchPerson = os
  .route({
    method: 'GET',
    path: '/search/person',
    tags: ['Search'],
    summary: 'Search people',
    description: 'Search for people by name.',
  })
  .input(z.object({ name: z.string(), withHidden: z.stringbool().exactOptional() }))
  .output(z.array(PersonResponseDtoSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSearchPlaces = os
  .route({
    method: 'GET',
    path: '/search/places',
    tags: ['Search'],
    summary: 'Search places',
    description: 'Search for places by name.',
  })
  .input(z.object({ name: z.string() }))
  .output(z.array(PlacesResponseDtoSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postSearchRandom = os
  .route({
    method: 'POST',
    path: '/search/random',
    tags: ['Search'],
    summary: 'Search random assets',
    description: 'Retrieve a random selection of assets based on the provided criteria.',
  })
  .input(RandomSearchDtoSchema)
  .output(z.array(AssetResponseDtoSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postSearchSmart = os
  .route({
    method: 'POST',
    path: '/search/smart',
    tags: ['Search'],
    summary: 'Smart asset search',
    description:
      'Perform a smart search for assets by using machine learning vectors to determine relevance.',
  })
  .input(SmartSearchDtoSchema)
  .output(SearchResponseDtoSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postSearchStatistics = os
  .route({
    method: 'POST',
    path: '/search/statistics',
    tags: ['Search'],
    summary: 'Search asset statistics',
    description:
      'Retrieve statistical data about assets based on search criteria, such as the total matching count.',
  })
  .input(StatisticsSearchDtoSchema)
  .output(SearchStatisticsResponseDtoSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSearchSuggestions = os
  .route({
    method: 'GET',
    path: '/search/suggestions',
    tags: ['Search'],
    summary: 'Retrieve search suggestions',
    description:
      'Retrieve search suggestions based on partial input. This endpoint is used for typeahead search features.',
  })
  .input(
    z.object({
      country: z.string().exactOptional(),
      includeNull: z.stringbool().exactOptional(),
      lensModel: z.string().exactOptional(),
      make: z.string().exactOptional(),
      model: z.string().exactOptional(),
      state: z.string().exactOptional(),
      type: SearchSuggestionTypeSchema,
    }),
  )
  .output(z.array(z.string()))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
