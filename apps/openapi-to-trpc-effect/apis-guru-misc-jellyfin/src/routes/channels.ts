import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userId: Schema.optionalKey(
            Schema.NullOr(Schema.String.check(Schema.isUUID())).annotate({
              description: 'User Id to filter by. Use System.Guid.Empty to not filter by user.',
            }),
          ),
          startIndex: Schema.optionalKey(
            Schema.NullOr(Schema.Number.check(Schema.isInt32())).annotate({
              description:
                'Optional. The record index to start at. All items with a lower index will be dropped from the results.',
            }),
          ),
          limit: Schema.optionalKey(
            Schema.NullOr(Schema.Number.check(Schema.isInt32())).annotate({
              description: 'Optional. The maximum number of records to return.',
            }),
          ),
          supportsLatestItems: Schema.optionalKey(
            Schema.NullOr(Schema.Boolean).annotate({
              description: 'Optional. Filter by channels that support getting latest items.',
            }),
          ),
          supportsMediaDeletion: Schema.optionalKey(
            Schema.NullOr(Schema.Boolean).annotate({
              description: 'Optional. Filter by channels that support media deletion.',
            }),
          ),
          isFavorite: Schema.optionalKey(
            Schema.NullOr(Schema.Boolean).annotate({
              description: 'Optional. Filter by channels that are favorite.',
            }),
          ),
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
          userId: Schema.optionalKey(
            Schema.NullOr(Schema.String.check(Schema.isUUID())).annotate({
              description: 'Optional. User Id.',
            }),
          ),
          startIndex: Schema.optionalKey(
            Schema.NullOr(Schema.Number.check(Schema.isInt32())).annotate({
              description:
                'Optional. The record index to start at. All items with a lower index will be dropped from the results.',
            }),
          ),
          limit: Schema.optionalKey(
            Schema.NullOr(Schema.Number.check(Schema.isInt32())).annotate({
              description: 'Optional. The maximum number of records to return.',
            }),
          ),
          filters: Schema.optionalKey(
            Schema.NullOr(Schema.Array(ItemFilterSchema)).annotate({
              description: 'Optional. Specify additional filters to apply.',
            }),
          ),
          fields: Schema.optionalKey(
            Schema.NullOr(Schema.Array(ItemFieldsSchema)).annotate({
              description:
                'Optional. Specify additional fields of information to return in the output.',
            }),
          ),
          channelIds: Schema.optionalKey(
            Schema.NullOr(Schema.Array(Schema.String.check(Schema.isUUID()))).annotate({
              description: "Optional. Specify one or more channel id's, comma delimited.",
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(BaseItemDtoQueryResultSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getChannelsChannelIdFeatures: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          channelId: Schema.String.check(Schema.isUUID()).annotate({ description: 'Channel id.' }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ChannelFeaturesSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getChannelsChannelIdItems: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          channelId: Schema.String.check(Schema.isUUID()).annotate({ description: 'Channel Id.' }),
          folderId: Schema.optionalKey(
            Schema.NullOr(Schema.String.check(Schema.isUUID())).annotate({
              description: 'Optional. Folder Id.',
            }),
          ),
          userId: Schema.optionalKey(
            Schema.NullOr(Schema.String.check(Schema.isUUID())).annotate({
              description: 'Optional. User Id.',
            }),
          ),
          startIndex: Schema.optionalKey(
            Schema.NullOr(Schema.Number.check(Schema.isInt32())).annotate({
              description:
                'Optional. The record index to start at. All items with a lower index will be dropped from the results.',
            }),
          ),
          limit: Schema.optionalKey(
            Schema.NullOr(Schema.Number.check(Schema.isInt32())).annotate({
              description: 'Optional. The maximum number of records to return.',
            }),
          ),
          sortOrder: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description: 'Optional. Sort Order - Ascending,Descending.',
            }),
          ),
          filters: Schema.optionalKey(
            Schema.NullOr(Schema.Array(ItemFilterSchema)).annotate({
              description: 'Optional. Specify additional filters to apply.',
            }),
          ),
          sortBy: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description:
                'Optional. Specify one or more sort orders, comma delimited. Options: Album, AlbumArtist, Artist, Budget, CommunityRating, CriticRating, DateCreated, DatePlayed, PlayCount, PremiereDate, ProductionYear, SortName, Random, Revenue, Runtime.',
            }),
          ),
          fields: Schema.optionalKey(
            Schema.NullOr(Schema.Array(ItemFieldsSchema)).annotate({
              description:
                'Optional. Specify additional fields of information to return in the output.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(BaseItemDtoQueryResultSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
