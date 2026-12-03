import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  BaseItemDtoQueryResultSchema,
  ChannelFeaturesSchema,
  ItemFieldsSchema,
  ItemFilterSchema,
  ItemSortBySchema,
  SortOrderSchema,
} from '../components'

const t = initTRPC.create()

export const ChannelsRouter = t.router({
  getChannels: t.procedure
    .input(
      z.object({
        userId: z.uuid().exactOptional(),
        startIndex: z.int32().exactOptional(),
        limit: z.int32().exactOptional(),
        supportsLatestItems: z.boolean().exactOptional(),
        supportsMediaDeletion: z.boolean().exactOptional(),
        isFavorite: z.boolean().exactOptional(),
      }),
    )
    .output(BaseItemDtoQueryResultSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getChannelsChannelIdFeatures: t.procedure
    .input(z.object({ channelId: z.uuid() }))
    .output(ChannelFeaturesSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getChannelsChannelIdItems: t.procedure
    .input(
      z.object({
        channelId: z.uuid(),
        folderId: z.uuid().exactOptional(),
        userId: z.uuid().exactOptional(),
        startIndex: z.int32().exactOptional(),
        limit: z.int32().exactOptional(),
        sortOrder: z.array(SortOrderSchema).exactOptional(),
        filters: z.array(ItemFilterSchema).exactOptional(),
        sortBy: z.array(ItemSortBySchema).exactOptional(),
        fields: z.array(ItemFieldsSchema).exactOptional(),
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
        userId: z.uuid().exactOptional(),
        startIndex: z.int32().exactOptional(),
        limit: z.int32().exactOptional(),
        filters: z.array(ItemFilterSchema).exactOptional(),
        fields: z.array(ItemFieldsSchema).exactOptional(),
        channelIds: z.array(z.uuid()).exactOptional(),
      }),
    )
    .output(BaseItemDtoQueryResultSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
