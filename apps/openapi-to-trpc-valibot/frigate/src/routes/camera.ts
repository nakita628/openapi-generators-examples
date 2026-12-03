import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const cameraRouter = t.router({
  putCameraCameraNameSetFeatureSubCommand: t.procedure
    .input(
      v.object({
        camera_name: v.string(),
        feature: v.string(),
        sub_command: v.union([v.string(), v.null()]),
        value: v.pipe(v.string(), v.description('The value to set for the feature')),
      }),
    )
    .output(v.any())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putCameraCameraNameSetFeature: t.procedure
    .input(
      v.object({
        camera_name: v.string(),
        feature: v.string(),
        sub_command: v.optional(v.union([v.string(), v.null()])),
        value: v.pipe(v.string(), v.description('The value to set for the feature')),
      }),
    )
    .output(v.any())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
