import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { FeatureCollectionTagSchema, StaticOverlayFeatureSchema } from '../components'

const t = initTRPC.create()

export const styleRouter = t.router({
  getStyleStyleId: t.procedure.input(v.object({ style_id: v.string() })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getStyleStyleIdZXYFormat: t.procedure
    .input(
      v.object({
        style_id: v.string(),
        z: v.pipe(
          v.number(),
          v.integer(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
          v.minValue(0),
        ),
        x: v.pipe(
          v.number(),
          v.integer(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
          v.minValue(0),
        ),
        y: v.pipe(
          v.number(),
          v.integer(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
          v.minValue(0),
        ),
        format: v.pipe(
          v.picklist(['png', 'jpg', 'webp']),
          v.description('Image format requested in the URL.'),
        ),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getStyleStyleIdStaticCameraSizeFormat: t.procedure
    .input(
      v.object({
        style_id: v.string(),
        camera: v.string(),
        size: v.string(),
        format: v.pipe(
          v.picklist(['png', 'jpg', 'webp']),
          v.description('Image format requested in the URL.'),
        ),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postStyleStyleIdStaticCameraSizeFormat: t.procedure
    .input(
      v.object({
        style_id: v.string(),
        camera: v.string(),
        size: v.string(),
        format: v.pipe(
          v.picklist(['png', 'jpg', 'webp']),
          v.description('Image format requested in the URL.'),
        ),
        features: v.pipe(
          v.array(StaticOverlayFeatureSchema),
          v.description('Features to overlay on the rendered base map, in draw order.'),
        ),
        type: v.pipe(
          FeatureCollectionTagSchema,
          v.description('`GeoJSON` type discriminator. Must be `"FeatureCollection"`.'),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
