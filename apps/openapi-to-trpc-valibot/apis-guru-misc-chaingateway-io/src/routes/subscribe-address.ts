import { initTRPC, TRPCError } from '@trpc/server'
import { SubscribeAddressRequestSchema, SubscribeAddressSchema } from '../components'

const t = initTRPC.create()

export const subscribeAddressRouter = t.router({
  postSubscribeAddress: t.procedure
    .input(SubscribeAddressRequestSchema)
    .output(SubscribeAddressSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
