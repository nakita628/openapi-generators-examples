import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const keyframeAnalysisRouter = t.router({
  getKeyframeAnalysis: t.procedure
    .input(v.object({ camera: v.optional(v.string(), '') }))
    .output(v.any())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
