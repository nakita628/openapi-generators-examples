import { initTRPC, TRPCError } from '@trpc/server'
import { AbortRequestSchema, AbortResponseSchema } from '../components'

const t = initTRPC.create()

export const abortRouter = t.router({
  postAbort: t.procedure
    .input(AbortRequestSchema)
    .output(AbortResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
