import { initTRPC, TRPCError } from '@trpc/server'
import { CoreReadyToPaySchema, ReadyToPayMethodsSchema } from '../components'

const t = initTRPC.create()

export const readyToPayRouter = t.router({
  postReadyToPay: t.procedure
    .input(CoreReadyToPaySchema)
    .output(ReadyToPayMethodsSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
