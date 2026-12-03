import { os } from '@orpc/server'
import * as z from 'zod'
import {
  BaseItemDtoQueryResultSchema,
  ImageTypeSchema,
  ItemFieldsSchema,
  ItemSortBySchema,
} from '../components'

export const getShowsItemIdSimilar = os
  .route({
    method: 'GET',
    path: '/Shows/{itemId}/Similar',
    tags: ['Library'],
    summary: 'Gets similar items.',
    successDescription: 'Similar items returned.',
  })
  .input(
    z.object({
      itemId: z.uuid(),
      excludeArtistIds: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.uuid()),
        )
        .exactOptional(),
      userId: z.uuid().exactOptional(),
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .exactOptional(),
      fields: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(ItemFieldsSchema),
        )
        .exactOptional(),
    }),
  )
  .output(BaseItemDtoQueryResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getShowsSeriesIdEpisodes = os
  .route({
    method: 'GET',
    path: '/Shows/{seriesId}/Episodes',
    tags: ['Show'],
    summary: 'Gets episodes for a tv season.',
  })
  .input(
    z.object({
      seriesId: z.uuid(),
      userId: z.uuid().exactOptional(),
      fields: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(ItemFieldsSchema),
        )
        .exactOptional(),
      season: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .exactOptional(),
      seasonId: z.uuid().exactOptional(),
      isMissing: z.stringbool().exactOptional(),
      adjacentTo: z.uuid().exactOptional(),
      startItemId: z.uuid().exactOptional(),
      startIndex: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .exactOptional(),
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .exactOptional(),
      enableImages: z.stringbool().exactOptional(),
      imageTypeLimit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .exactOptional(),
      enableImageTypes: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(ImageTypeSchema),
        )
        .exactOptional(),
      enableUserData: z.stringbool().exactOptional(),
      sortBy: ItemSortBySchema.exactOptional(),
    }),
  )
  .output(BaseItemDtoQueryResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getShowsSeriesIdSeasons = os
  .route({
    method: 'GET',
    path: '/Shows/{seriesId}/Seasons',
    tags: ['Show'],
    summary: 'Gets seasons for a tv series.',
  })
  .input(
    z.object({
      seriesId: z.uuid(),
      userId: z.uuid().exactOptional(),
      fields: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(ItemFieldsSchema),
        )
        .exactOptional(),
      isSpecialSeason: z.stringbool().exactOptional(),
      isMissing: z.stringbool().exactOptional(),
      adjacentTo: z.uuid().exactOptional(),
      enableImages: z.stringbool().exactOptional(),
      imageTypeLimit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .exactOptional(),
      enableImageTypes: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(ImageTypeSchema),
        )
        .exactOptional(),
      enableUserData: z.stringbool().exactOptional(),
    }),
  )
  .output(BaseItemDtoQueryResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getShowsNextUp = os
  .route({
    method: 'GET',
    path: '/Shows/NextUp',
    tags: ['Show'],
    summary: 'Gets a list of next up episodes.',
  })
  .input(
    z.object({
      userId: z.uuid().exactOptional(),
      startIndex: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .exactOptional(),
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .exactOptional(),
      fields: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(ItemFieldsSchema),
        )
        .exactOptional(),
      seriesId: z.uuid().exactOptional(),
      parentId: z.uuid().exactOptional(),
      enableImages: z.stringbool().exactOptional(),
      imageTypeLimit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .exactOptional(),
      enableImageTypes: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(ImageTypeSchema),
        )
        .exactOptional(),
      enableUserData: z.stringbool().exactOptional(),
      nextUpDateCutoff: z.iso.datetime({ offset: true }).exactOptional(),
      enableTotalRecordCount: z.stringbool().default(true).exactOptional(),
      enableResumable: z.stringbool().default(true).exactOptional(),
      enableRewatching: z.stringbool().default(false).exactOptional(),
    }),
  )
  .output(BaseItemDtoQueryResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getShowsUpcoming = os
  .route({
    method: 'GET',
    path: '/Shows/Upcoming',
    tags: ['Show'],
    summary: 'Gets a list of upcoming episodes.',
  })
  .input(
    z.object({
      userId: z.uuid().exactOptional(),
      startIndex: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .exactOptional(),
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .exactOptional(),
      fields: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(ItemFieldsSchema),
        )
        .exactOptional(),
      parentId: z.uuid().exactOptional(),
      enableImages: z.stringbool().exactOptional(),
      imageTypeLimit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .exactOptional(),
      enableImageTypes: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(ImageTypeSchema),
        )
        .exactOptional(),
      enableUserData: z.stringbool().exactOptional(),
    }),
  )
  .output(BaseItemDtoQueryResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
