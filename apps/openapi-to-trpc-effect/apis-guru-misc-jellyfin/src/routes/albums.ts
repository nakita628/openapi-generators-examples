import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { BaseItemDtoQueryResultSchema, ImageTypeSchema, ItemFieldsSchema } from '../components'

const t = initTRPC.create()

export const AlbumsRouter = t.router({
  getAlbumsIdInstantMix: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(Schema.isUUID()).annotate({ description: 'The item id.' }),
          userId: Schema.optionalKey(
            Schema.NullOr(Schema.String.check(Schema.isUUID())).annotate({
              description: 'Optional. Filter by user id, and attach user data.',
            }),
          ),
          limit: Schema.optionalKey(
            Schema.NullOr(Schema.Number.check(Schema.isInt32())).annotate({
              description: 'Optional. The maximum number of records to return.',
            }),
          ),
          fields: Schema.optionalKey(
            Schema.NullOr(Schema.Array(ItemFieldsSchema)).annotate({
              description:
                'Optional. Specify additional fields of information to return in the output.',
            }),
          ),
          enableImages: Schema.optionalKey(
            Schema.NullOr(Schema.Boolean).annotate({
              description: 'Optional. Include image information in output.',
            }),
          ),
          enableUserData: Schema.optionalKey(
            Schema.NullOr(Schema.Boolean).annotate({ description: 'Optional. Include user data.' }),
          ),
          imageTypeLimit: Schema.optionalKey(
            Schema.NullOr(Schema.Number.check(Schema.isInt32())).annotate({
              description: 'Optional. The max number of images to return, per image type.',
            }),
          ),
          enableImageTypes: Schema.optionalKey(
            Schema.NullOr(Schema.Array(ImageTypeSchema)).annotate({
              description: 'Optional. The image types to include in the output.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(BaseItemDtoQueryResultSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAlbumsItemIdSimilar: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          itemId: Schema.String.check(Schema.isUUID()).annotate({ description: 'The item id.' }),
          excludeArtistIds: Schema.optionalKey(
            Schema.NullOr(Schema.Array(Schema.String.check(Schema.isUUID()))).annotate({
              description: 'Exclude artist ids.',
            }),
          ),
          userId: Schema.optionalKey(
            Schema.NullOr(Schema.String.check(Schema.isUUID())).annotate({
              description: 'Optional. Filter by user id, and attach user data.',
            }),
          ),
          limit: Schema.optionalKey(
            Schema.NullOr(Schema.Number.check(Schema.isInt32())).annotate({
              description: 'Optional. The maximum number of records to return.',
            }),
          ),
          fields: Schema.optionalKey(
            Schema.NullOr(Schema.Array(ItemFieldsSchema)).annotate({
              description:
                'Optional. Specify additional fields of information to return in the output. This allows multiple, comma delimited. Options: Budget, Chapters, DateCreated, Genres, HomePageUrl, IndexOptions, MediaStreams, Overview, ParentId, Path, People, ProviderIds, PrimaryImageAspectRatio, Revenue, SortName, Studios, Taglines, TrailerUrls.',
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
