import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { FeatureCollectionTagSchema, StaticOverlayFeatureSchema } from '../components'

const t = initTRPC.create()

export const styleRouter = t.router({
  getStyleStyleId: t.procedure.input(z.object({ style_id: z.string() })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getStyleStyleIdZXYFormat: t.procedure
    .input(
      z.object({
        style_id: z.string(),
        z: z.int32().min(0),
        x: z.int32().min(0),
        y: z.int32().min(0),
        format: z
          .enum(['png', 'jpg', 'webp'])
          .meta({ description: 'Image format requested in the URL.' }),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getStyleStyleIdStaticCameraSizeFormat: t.procedure
    .input(
      z.object({
        style_id: z.string(),
        camera: z.string(),
        size: z.string(),
        format: z
          .enum(['png', 'jpg', 'webp'])
          .meta({ description: 'Image format requested in the URL.' }),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postStyleStyleIdStaticCameraSizeFormat: t.procedure
    .input(
      z.object({
        style_id: z.string(),
        camera: z.string(),
        size: z.string(),
        format: z
          .enum(['png', 'jpg', 'webp'])
          .meta({ description: 'Image format requested in the URL.' }),
        features: z
          .array(StaticOverlayFeatureSchema)
          .meta({ description: 'Features to overlay on the rendered base map, in draw order.' }),
        type: FeatureCollectionTagSchema.meta({
          description: '`GeoJSON` type discriminator. Must be `"FeatureCollection"`.',
        }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
