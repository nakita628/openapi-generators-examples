import { initTRPC, TRPCError } from '@trpc/server'
import { DeletePayoutMethodRequestSchema, GenericResponseSchema } from '../components'

const t = initTRPC.create()

export const deletePayoutMethodsRouter = t.router({
  postDeletePayoutMethods: t.procedure
    .input(DeletePayoutMethodRequestSchema)
    .output(GenericResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
