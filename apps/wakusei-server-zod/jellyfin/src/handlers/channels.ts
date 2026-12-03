import { os } from '@orpc/server'
import * as z from 'zod'
import {
  BaseItemDtoQueryResultSchema,
  ChannelFeaturesSchema,
  ItemFieldsSchema,
  ItemFilterSchema,
  ItemSortBySchema,
  SortOrderSchema,
} from '../components'

export const getChannels = os
  .route({
    method: 'GET',
    path: '/Channels',
    tags: ['Channel'],
    summary: 'Gets available channels.',
    successDescription: 'Channels returned.',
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
      supportsLatestItems: z.stringbool().exactOptional(),
      supportsMediaDeletion: z.stringbool().exactOptional(),
      isFavorite: z.stringbool().exactOptional(),
    }),
  )
  .output(BaseItemDtoQueryResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getChannelsChannelIdFeatures = os
  .route({
    method: 'GET',
    path: '/Channels/{channelId}/Features',
    tags: ['Channel'],
    summary: 'Get channel features.',
    successDescription: 'Channel features returned.',
  })
  .input(z.object({ channelId: z.uuid() }))
  .output(ChannelFeaturesSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getChannelsChannelIdItems = os
  .route({
    method: 'GET',
    path: '/Channels/{channelId}/Items',
    tags: ['Channel'],
    summary: 'Get channel items.',
    successDescription: 'Channel items returned.',
  })
  .input(
    z.object({
      channelId: z.uuid(),
      folderId: z.uuid().exactOptional(),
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
      sortOrder: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(SortOrderSchema),
        )
        .exactOptional(),
      filters: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(ItemFilterSchema),
        )
        .exactOptional(),
      sortBy: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(ItemSortBySchema),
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

export const getChannelsFeatures = os
  .route({
    method: 'GET',
    path: '/Channels/Features',
    tags: ['Channel'],
    summary: 'Get all channel features.',
    successDescription: 'All channel features returned.',
  })
  .output(z.array(ChannelFeaturesSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getChannelsItemsLatest = os
  .route({
    method: 'GET',
    path: '/Channels/Items/Latest',
    tags: ['Channel'],
    summary: 'Gets latest channel items.',
    successDescription: 'Latest channel items returned.',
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
      filters: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(ItemFilterSchema),
        )
        .exactOptional(),
      fields: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(ItemFieldsSchema),
        )
        .exactOptional(),
      channelIds: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.uuid()),
        )
        .exactOptional(),
    }),
  )
  .output(BaseItemDtoQueryResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
