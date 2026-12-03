import { initTRPC, TRPCError } from '@trpc/server'
import { StoreDetailRequestSchema, StoreDetailResponseSchema } from '../components'

const t = initTRPC.create()

export const storeDetailRouter = t.router({
  postStoreDetail: t.procedure
    .input(StoreDetailRequestSchema)
    .output(StoreDetailResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
