import { os } from '@orpc/server'
import * as z from 'zod'
import {
  BaseItemDtoQueryResultSchema,
  ChannelFeaturesSchema,
  ItemFieldsSchema,
  ItemFilterSchema,
} from '../components'

export const getChannels = os
  .route({
    method: 'GET',
    path: '/Channels',
    tags: ['Channels'],
    summary: 'Gets available channels.',
    successDescription: 'Channels returned.',
  })
  .input(
    z.object({
      userId: z
        .uuid()
        .nullable()
        .meta({ description: 'User Id to filter by. Use System.Guid.Empty to not filter by user.' })
        .exactOptional(),
      startIndex: z
        .preprocess(
          (val) => (val === 'null' ? null : val),
          z
            .preprocess(
              (val) =>
                typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
              z.int32(),
            )
            .nullable()
            .meta({
              description:
                'Optional. The record index to start at. All items with a lower index will be dropped from the results.',
            }),
        )
        .exactOptional(),
      limit: z
        .preprocess(
          (val) => (val === 'null' ? null : val),
          z
            .preprocess(
              (val) =>
                typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
              z.int32(),
            )
            .nullable()
            .meta({ description: 'Optional. The maximum number of records to return.' }),
        )
        .exactOptional(),
      supportsLatestItems: z
        .preprocess(
          (val) => (val === 'null' ? null : val),
          z
            .stringbool()
            .nullable()
            .meta({
              description: 'Optional. Filter by channels that support getting latest items.',
            }),
        )
        .exactOptional(),
      supportsMediaDeletion: z
        .preprocess(
          (val) => (val === 'null' ? null : val),
          z
            .stringbool()
            .nullable()
            .meta({ description: 'Optional. Filter by channels that support media deletion.' }),
        )
        .exactOptional(),
      isFavorite: z
        .preprocess(
          (val) => (val === 'null' ? null : val),
          z
            .stringbool()
            .nullable()
            .meta({ description: 'Optional. Filter by channels that are favorite.' }),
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
    tags: ['Channels'],
    summary: 'Get all channel features.',
    successDescription: 'All channel features returned.',
  })
  .output(z.array(ChannelFeaturesSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getChannelsItemsLatest = os
  .route({
    method: 'GET',
    path: '/Channels/Items/Latest',
    tags: ['Channels'],
    summary: 'Gets latest channel items.',
    successDescription: 'Latest channel items returned.',
  })
  .input(
    z.object({
      userId: z.uuid().nullable().meta({ description: 'Optional. User Id.' }).exactOptional(),
      startIndex: z
        .preprocess(
          (val) => (val === 'null' ? null : val),
          z
            .preprocess(
              (val) =>
                typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
              z.int32(),
            )
            .nullable()
            .meta({
              description:
                'Optional. The record index to start at. All items with a lower index will be dropped from the results.',
            }),
        )
        .exactOptional(),
      limit: z
        .preprocess(
          (val) => (val === 'null' ? null : val),
          z
            .preprocess(
              (val) =>
                typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
              z.int32(),
            )
            .nullable()
            .meta({ description: 'Optional. The maximum number of records to return.' }),
        )
        .exactOptional(),
      filters: z
        .preprocess(
          (val) => (val === 'null' ? null : val),
          z
            .preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(ItemFilterSchema),
            )
            .nullable()
            .meta({ description: 'Optional. Specify additional filters to apply.' }),
        )
        .exactOptional(),
      fields: z
        .preprocess(
          (val) => (val === 'null' ? null : val),
          z
            .preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(ItemFieldsSchema),
            )
            .nullable()
            .meta({
              description:
                'Optional. Specify additional fields of information to return in the output.',
            }),
        )
        .exactOptional(),
      channelIds: z
        .preprocess(
          (val) => (val === 'null' ? null : val),
          z
            .preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.uuid()),
            )
            .nullable()
            .meta({ description: "Optional. Specify one or more channel id's, comma delimited." }),
        )
        .exactOptional(),
    }),
  )
  .output(BaseItemDtoQueryResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getChannelsChannelIdFeatures = os
  .route({
    method: 'GET',
    path: '/Channels/{channelId}/Features',
    tags: ['Channels'],
    summary: 'Get channel features.',
    successDescription: 'Channel features returned.',
  })
  .input(z.object({ channelId: z.uuid().meta({ description: 'Channel id.' }) }))
  .output(ChannelFeaturesSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getChannelsChannelIdItems = os
  .route({
    method: 'GET',
    path: '/Channels/{channelId}/Items',
    tags: ['Channels'],
    summary: 'Get channel items.',
    successDescription: 'Channel items returned.',
  })
  .input(
    z.object({
      channelId: z.uuid().meta({ description: 'Channel Id.' }),
      folderId: z.uuid().nullable().meta({ description: 'Optional. Folder Id.' }).exactOptional(),
      userId: z.uuid().nullable().meta({ description: 'Optional. User Id.' }).exactOptional(),
      startIndex: z
        .preprocess(
          (val) => (val === 'null' ? null : val),
          z
            .preprocess(
              (val) =>
                typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
              z.int32(),
            )
            .nullable()
            .meta({
              description:
                'Optional. The record index to start at. All items with a lower index will be dropped from the results.',
            }),
        )
        .exactOptional(),
      limit: z
        .preprocess(
          (val) => (val === 'null' ? null : val),
          z
            .preprocess(
              (val) =>
                typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
              z.int32(),
            )
            .nullable()
            .meta({ description: 'Optional. The maximum number of records to return.' }),
        )
        .exactOptional(),
      sortOrder: z
        .string()
        .nullable()
        .meta({ description: 'Optional. Sort Order - Ascending,Descending.' })
        .exactOptional(),
      filters: z
        .preprocess(
          (val) => (val === 'null' ? null : val),
          z
            .preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(ItemFilterSchema),
            )
            .nullable()
            .meta({ description: 'Optional. Specify additional filters to apply.' }),
        )
        .exactOptional(),
      sortBy: z
        .string()
        .nullable()
        .meta({
          description:
            'Optional. Specify one or more sort orders, comma delimited. Options: Album, AlbumArtist, Artist, Budget, CommunityRating, CriticRating, DateCreated, DatePlayed, PlayCount, PremiereDate, ProductionYear, SortName, Random, Revenue, Runtime.',
        })
        .exactOptional(),
      fields: z
        .preprocess(
          (val) => (val === 'null' ? null : val),
          z
            .preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(ItemFieldsSchema),
            )
            .nullable()
            .meta({
              description:
                'Optional. Specify additional fields of information to return in the output.',
            }),
        )
        .exactOptional(),
    }),
  )
  .output(BaseItemDtoQueryResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
