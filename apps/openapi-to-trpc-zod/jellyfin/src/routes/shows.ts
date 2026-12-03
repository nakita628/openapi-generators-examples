import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  BaseItemDtoQueryResultSchema,
  ImageTypeSchema,
  ItemFieldsSchema,
  ItemSortBySchema,
} from '../components'

const t = initTRPC.create()

export const ShowsRouter = t.router({
  getShowsItemIdSimilar: t.procedure
    .input(
      z.object({
        itemId: z.uuid(),
        excludeArtistIds: z.array(z.uuid()).exactOptional(),
        userId: z.uuid().exactOptional(),
        limit: z.int32().exactOptional(),
        fields: z.array(ItemFieldsSchema).exactOptional(),
      }),
    )
    .output(BaseItemDtoQueryResultSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getShowsSeriesIdEpisodes: t.procedure
    .input(
      z.object({
        seriesId: z.uuid(),
        userId: z.uuid().exactOptional(),
        fields: z.array(ItemFieldsSchema).exactOptional(),
        season: z.int32().exactOptional(),
        seasonId: z.uuid().exactOptional(),
        isMissing: z.boolean().exactOptional(),
        adjacentTo: z.uuid().exactOptional(),
        startItemId: z.uuid().exactOptional(),
        startIndex: z.int32().exactOptional(),
        limit: z.int32().exactOptional(),
        enableImages: z.boolean().exactOptional(),
        imageTypeLimit: z.int32().exactOptional(),
        enableImageTypes: z.array(ImageTypeSchema).exactOptional(),
        enableUserData: z.boolean().exactOptional(),
        sortBy: ItemSortBySchema.exactOptional(),
      }),
    )
    .output(BaseItemDtoQueryResultSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getShowsSeriesIdSeasons: t.procedure
    .input(
      z.object({
        seriesId: z.uuid(),
        userId: z.uuid().exactOptional(),
        fields: z.array(ItemFieldsSchema).exactOptional(),
        isSpecialSeason: z.boolean().exactOptional(),
        isMissing: z.boolean().exactOptional(),
        adjacentTo: z.uuid().exactOptional(),
        enableImages: z.boolean().exactOptional(),
        imageTypeLimit: z.int32().exactOptional(),
        enableImageTypes: z.array(ImageTypeSchema).exactOptional(),
        enableUserData: z.boolean().exactOptional(),
      }),
    )
    .output(BaseItemDtoQueryResultSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getShowsNextUp: t.procedure
    .input(
      z.object({
        userId: z.uuid().exactOptional(),
        startIndex: z.int32().exactOptional(),
        limit: z.int32().exactOptional(),
        fields: z.array(ItemFieldsSchema).exactOptional(),
        seriesId: z.uuid().exactOptional(),
        parentId: z.uuid().exactOptional(),
        enableImages: z.boolean().exactOptional(),
        imageTypeLimit: z.int32().exactOptional(),
        enableImageTypes: z.array(ImageTypeSchema).exactOptional(),
        enableUserData: z.boolean().exactOptional(),
        nextUpDateCutoff: z.iso.datetime({ offset: true }).exactOptional(),
        enableTotalRecordCount: z.boolean().default(true).exactOptional(),
        enableResumable: z.boolean().default(true).exactOptional(),
        enableRewatching: z.boolean().default(false).exactOptional(),
      }),
    )
    .output(BaseItemDtoQueryResultSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getShowsUpcoming: t.procedure
    .input(
      z.object({
        userId: z.uuid().exactOptional(),
        startIndex: z.int32().exactOptional(),
        limit: z.int32().exactOptional(),
        fields: z.array(ItemFieldsSchema).exactOptional(),
        parentId: z.uuid().exactOptional(),
        enableImages: z.boolean().exactOptional(),
        imageTypeLimit: z.int32().exactOptional(),
        enableImageTypes: z.array(ImageTypeSchema).exactOptional(),
        enableUserData: z.boolean().exactOptional(),
      }),
    )
    .output(BaseItemDtoQueryResultSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
