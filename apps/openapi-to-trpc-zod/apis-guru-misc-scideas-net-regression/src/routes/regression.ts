import { initTRPC, TRPCError } from '@trpc/server'
import { InlineResponse200Schema, RegressionApiBodySchema } from '../components'

const t = initTRPC.create()

export const regressionRouter = t.router({
  postRegressionApi: t.procedure
    .input(RegressionApiBodySchema)
    .output(InlineResponse200Schema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
