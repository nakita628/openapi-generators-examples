import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  BaseItemDtoQueryResultSchema,
  ChannelFeaturesSchema,
  ItemFieldsSchema,
  ItemFilterSchema,
} from '../components'

const t = initTRPC.create()

export const ChannelsRouter = t.router({
  getChannels: t.procedure
    .input(
      z.object({
        userId: z
          .uuid()
          .nullable()
          .meta({
            description: 'User Id to filter by. Use System.Guid.Empty to not filter by user.',
          })
          .exactOptional(),
        startIndex: z
          .int32()
          .nullable()
          .meta({
            description:
              'Optional. The record index to start at. All items with a lower index will be dropped from the results.',
          })
          .exactOptional(),
        limit: z
          .int32()
          .nullable()
          .meta({ description: 'Optional. The maximum number of records to return.' })
          .exactOptional(),
        supportsLatestItems: z
          .boolean()
          .nullable()
          .meta({ description: 'Optional. Filter by channels that support getting latest items.' })
          .exactOptional(),
        supportsMediaDeletion: z
          .boolean()
          .nullable()
          .meta({ description: 'Optional. Filter by channels that support media deletion.' })
          .exactOptional(),
        isFavorite: z
          .boolean()
          .nullable()
          .meta({ description: 'Optional. Filter by channels that are favorite.' })
          .exactOptional(),
      }),
    )
    .output(BaseItemDtoQueryResultSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getChannelsFeatures: t.procedure.output(z.array(ChannelFeaturesSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getChannelsItemsLatest: t.procedure
    .input(
      z.object({
        userId: z.uuid().nullable().meta({ description: 'Optional. User Id.' }).exactOptional(),
        startIndex: z
          .int32()
          .nullable()
          .meta({
            description:
              'Optional. The record index to start at. All items with a lower index will be dropped from the results.',
          })
          .exactOptional(),
        limit: z
          .int32()
          .nullable()
          .meta({ description: 'Optional. The maximum number of records to return.' })
          .exactOptional(),
        filters: z
          .array(ItemFilterSchema)
          .nullable()
          .meta({ description: 'Optional. Specify additional filters to apply.' })
          .exactOptional(),
        fields: z
          .array(ItemFieldsSchema)
          .nullable()
          .meta({
            description:
              'Optional. Specify additional fields of information to return in the output.',
          })
          .exactOptional(),
        channelIds: z
          .array(z.uuid())
          .nullable()
          .meta({ description: "Optional. Specify one or more channel id's, comma delimited." })
          .exactOptional(),
      }),
    )
    .output(BaseItemDtoQueryResultSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getChannelsChannelIdFeatures: t.procedure
    .input(z.object({ channelId: z.uuid().meta({ description: 'Channel id.' }) }))
    .output(ChannelFeaturesSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getChannelsChannelIdItems: t.procedure
    .input(
      z.object({
        channelId: z.uuid().meta({ description: 'Channel Id.' }),
        folderId: z.uuid().nullable().meta({ description: 'Optional. Folder Id.' }).exactOptional(),
        userId: z.uuid().nullable().meta({ description: 'Optional. User Id.' }).exactOptional(),
        startIndex: z
          .int32()
          .nullable()
          .meta({
            description:
              'Optional. The record index to start at. All items with a lower index will be dropped from the results.',
          })
          .exactOptional(),
        limit: z
          .int32()
          .nullable()
          .meta({ description: 'Optional. The maximum number of records to return.' })
          .exactOptional(),
        sortOrder: z
          .string()
          .nullable()
          .meta({ description: 'Optional. Sort Order - Ascending,Descending.' })
          .exactOptional(),
        filters: z
          .array(ItemFilterSchema)
          .nullable()
          .meta({ description: 'Optional. Specify additional filters to apply.' })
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
          .array(ItemFieldsSchema)
          .nullable()
          .meta({
            description:
              'Optional. Specify additional fields of information to return in the output.',
          })
          .exactOptional(),
      }),
    )
    .output(BaseItemDtoQueryResultSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
