import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const keyframeAnalysisRouter = t.router({
  getKeyframeAnalysis: t.procedure
    .input(z.object({ camera: z.string().default('').exactOptional() }))
    .output(z.any())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
