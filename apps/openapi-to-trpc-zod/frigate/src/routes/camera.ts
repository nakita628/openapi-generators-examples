import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const cameraRouter = t.router({
  putCameraCameraNameSetFeatureSubCommand: t.procedure
    .input(
      z.object({
        camera_name: z.string(),
        feature: z.string(),
        sub_command: z.union([z.string(), z.null()]),
        value: z.string().meta({ description: 'The value to set for the feature' }),
      }),
    )
    .output(z.any())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putCameraCameraNameSetFeature: t.procedure
    .input(
      z.object({
        camera_name: z.string(),
        feature: z.string(),
        sub_command: z.union([z.string(), z.null()]).exactOptional(),
        value: z.string().meta({ description: 'The value to set for the feature' }),
      }),
    )
    .output(z.any())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
