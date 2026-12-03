import { initTRPC, TRPCError } from '@trpc/server'
import { ConnectionRequestSchema, SuccessResponseSchema } from '../components'

const t = initTRPC.create()

export const connRouter = t.router({
  postConnRemove: t.procedure
    .input(ConnectionRequestSchema)
    .output(SuccessResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postConnKick: t.procedure
    .input(ConnectionRequestSchema)
    .output(SuccessResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
