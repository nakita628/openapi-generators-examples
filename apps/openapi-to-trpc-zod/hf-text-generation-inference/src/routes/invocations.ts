import { initTRPC, TRPCError } from '@trpc/server'
import { SagemakerRequestSchema, SagemakerResponseSchema } from '../components'

const t = initTRPC.create()

export const invocationsRouter = t.router({
  postInvocations: t.procedure
    .input(SagemakerRequestSchema)
    .output(SagemakerResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
