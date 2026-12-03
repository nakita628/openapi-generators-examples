import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { FeatureCollectionTagSchema, StaticOverlayFeatureSchema } from '../components'

const t = initTRPC.create()

export const styleRouter = t.router({
  getStyleStyleId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ style_id: Schema.String })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getStyleStyleIdZXYFormat: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          style_id: Schema.String,
          z: Schema.Number.check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(0)),
          x: Schema.Number.check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(0)),
          y: Schema.Number.check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(0)),
          format: Schema.Literals(['png', 'jpg', 'webp']).annotate({
            description: 'Image format requested in the URL.',
          }),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getStyleStyleIdStaticCameraSizeFormat: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          style_id: Schema.String,
          camera: Schema.String,
          size: Schema.String,
          format: Schema.Literals(['png', 'jpg', 'webp']).annotate({
            description: 'Image format requested in the URL.',
          }),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postStyleStyleIdStaticCameraSizeFormat: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          style_id: Schema.String,
          camera: Schema.String,
          size: Schema.String,
          format: Schema.Literals(['png', 'jpg', 'webp']).annotate({
            description: 'Image format requested in the URL.',
          }),
          features: Schema.Array(StaticOverlayFeatureSchema).annotate({
            description: 'Features to overlay on the rendered base map, in draw order.',
          }),
          type: FeatureCollectionTagSchema.annotate({
            description: '`GeoJSON` type discriminator. Must be `"FeatureCollection"`.',
          }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
