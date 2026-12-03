import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { DetectionHardwareSchema, HwaccelRecommendationSchema } from '../components'

const t = initTRPC.create()

export const hardwareRouter = t.router({
  getHardwareProbe: t.procedure
    .input(v.object({ refresh: v.optional(v.boolean(), false) }))
    .output(v.array(DetectionHardwareSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getHardwareHwaccel: t.procedure
    .input(
      v.partial(
        v.object({
          detector: v.union([v.string(), v.null()]),
          codecs: v.union([v.string(), v.null()]),
        }),
      ),
    )
    .output(HwaccelRecommendationSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
