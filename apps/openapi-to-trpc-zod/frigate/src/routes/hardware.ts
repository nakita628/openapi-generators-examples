import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { DetectionHardwareSchema, HwaccelRecommendationSchema } from '../components'

const t = initTRPC.create()

export const hardwareRouter = t.router({
  getHardwareProbe: t.procedure
    .input(z.object({ refresh: z.boolean().default(false).exactOptional() }))
    .output(z.array(DetectionHardwareSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getHardwareHwaccel: t.procedure
    .input(
      z.object({
        detector: z.union([z.string(), z.null()]).exactOptional(),
        codecs: z.union([z.string(), z.null()]).exactOptional(),
      }),
    )
    .output(HwaccelRecommendationSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
