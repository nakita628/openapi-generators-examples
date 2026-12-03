import { initTRPC, TRPCError } from '@trpc/server'
import {
  GetStoresUnderAccountRequestSchema,
  GetStoresUnderAccountResponseSchema,
} from '../components'

const t = initTRPC.create()

export const getStoresUnderAccountRouter = t.router({
  postGetStoresUnderAccount: t.procedure
    .input(GetStoresUnderAccountRequestSchema)
    .output(GetStoresUnderAccountResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
