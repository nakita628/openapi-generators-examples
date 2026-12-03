import { initTRPC, TRPCError } from '@trpc/server'
import { CloseStoresRequestSchema, GenericResponseSchema } from '../components'

const t = initTRPC.create()

export const closeStoresRouter = t.router({
  postCloseStores: t.procedure
    .input(CloseStoresRequestSchema)
    .output(GenericResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
