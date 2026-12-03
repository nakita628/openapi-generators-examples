import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userId: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
          startIndex: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          limit: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          supportsLatestItems: Schema.optionalKey(Schema.Boolean),
          supportsMediaDeletion: Schema.optionalKey(Schema.Boolean),
          isFavorite: Schema.optionalKey(Schema.Boolean),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(BaseItemDtoQueryResultSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getChannelsChannelIdFeatures: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ channelId: Schema.String.check(Schema.isUUID()) })),
    )
    .output(Schema.toStandardSchemaV1(ChannelFeaturesSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getChannelsChannelIdItems: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          channelId: Schema.String.check(Schema.isUUID()),
          folderId: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
          userId: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
          startIndex: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          limit: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          sortOrder: Schema.optionalKey(Schema.Array(SortOrderSchema)),
          filters: Schema.optionalKey(Schema.Array(ItemFilterSchema)),
          sortBy: Schema.optionalKey(Schema.Array(ItemSortBySchema)),
          fields: Schema.optionalKey(Schema.Array(ItemFieldsSchema)),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(BaseItemDtoQueryResultSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getChannelsFeatures: t.procedure
    .output(Schema.toStandardSchemaV1(Schema.Array(ChannelFeaturesSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getChannelsItemsLatest: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userId: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
          startIndex: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          limit: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          filters: Schema.optionalKey(Schema.Array(ItemFilterSchema)),
          fields: Schema.optionalKey(Schema.Array(ItemFieldsSchema)),
          channelIds: Schema.optionalKey(Schema.Array(Schema.String.check(Schema.isUUID()))),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(BaseItemDtoQueryResultSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
