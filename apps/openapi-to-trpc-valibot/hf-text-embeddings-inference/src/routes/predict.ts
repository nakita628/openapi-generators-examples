import { initTRPC, TRPCError } from '@trpc/server'
import { PredictRequestSchema, PredictResponseSchema } from '../components'

const t = initTRPC.create()

export const predictRouter = t.router({
  postPredict: t.procedure
    .input(PredictRequestSchema)
    .output(PredictResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
