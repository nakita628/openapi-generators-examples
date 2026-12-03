import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  AssetOrderBySchema,
  AssetOrderSchema,
  AssetVisibilitySchema,
  TimeBucketAssetResponseDtoSchema,
  TimeBucketsResponseDtoSchema,
} from '../components'

const t = initTRPC.create()

export const timelineRouter = t.router({
  getTimelineBucket: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          albumId: Schema.optionalKey(
            Schema.String.check(
              Schema.isUUID(),
              Schema.isPattern(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
              ),
            ),
          ),
          bbox: Schema.optionalKey(
            Schema.String.annotate({
              jsonSchemaExamples: ['11.075683,49.416711,11.117589,49.454875'],
            }),
          ),
          hasCoordinates: Schema.optionalKey(Schema.Boolean),
          isFavorite: Schema.optionalKey(Schema.Boolean),
          isTrashed: Schema.optionalKey(Schema.Boolean),
          key: Schema.optionalKey(Schema.String),
          order: Schema.optionalKey(AssetOrderSchema),
          orderBy: Schema.optionalKey(AssetOrderBySchema),
          personId: Schema.optionalKey(
            Schema.String.check(
              Schema.isUUID(),
              Schema.isPattern(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
              ),
            ),
          ),
          slug: Schema.optionalKey(Schema.String),
          tagId: Schema.optionalKey(
            Schema.String.check(
              Schema.isUUID(),
              Schema.isPattern(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
              ),
            ),
          ),
          timeBucket: Schema.String.annotate({ jsonSchemaExamples: ['2024-01-01T00:00:00.000Z'] }),
          userId: Schema.optionalKey(
            Schema.String.check(
              Schema.isUUID(),
              Schema.isPattern(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
              ),
            ),
          ),
          visibility: Schema.optionalKey(AssetVisibilitySchema),
          withCoordinates: Schema.optionalKey(Schema.Boolean),
          withPartners: Schema.optionalKey(Schema.Boolean),
          withStacked: Schema.optionalKey(Schema.Boolean),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(TimeBucketAssetResponseDtoSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTimelineBuckets: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          albumId: Schema.optionalKey(
            Schema.String.check(
              Schema.isUUID(),
              Schema.isPattern(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
              ),
            ),
          ),
          bbox: Schema.optionalKey(
            Schema.String.annotate({
              jsonSchemaExamples: ['11.075683,49.416711,11.117589,49.454875'],
            }),
          ),
          hasCoordinates: Schema.optionalKey(Schema.Boolean),
          isFavorite: Schema.optionalKey(Schema.Boolean),
          isTrashed: Schema.optionalKey(Schema.Boolean),
          key: Schema.optionalKey(Schema.String),
          order: Schema.optionalKey(AssetOrderSchema),
          orderBy: Schema.optionalKey(AssetOrderBySchema),
          personId: Schema.optionalKey(
            Schema.String.check(
              Schema.isUUID(),
              Schema.isPattern(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
              ),
            ),
          ),
          slug: Schema.optionalKey(Schema.String),
          tagId: Schema.optionalKey(
            Schema.String.check(
              Schema.isUUID(),
              Schema.isPattern(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
              ),
            ),
          ),
          userId: Schema.optionalKey(
            Schema.String.check(
              Schema.isUUID(),
              Schema.isPattern(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
              ),
            ),
          ),
          visibility: Schema.optionalKey(AssetVisibilitySchema),
          withCoordinates: Schema.optionalKey(Schema.Boolean),
          withPartners: Schema.optionalKey(Schema.Boolean),
          withStacked: Schema.optionalKey(Schema.Boolean),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(TimeBucketsResponseDtoSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
