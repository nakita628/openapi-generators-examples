import { initTRPC, TRPCError } from '@trpc/server'
import { NewAddressRequestSchema, NewAddressSchema } from '../components'

const t = initTRPC.create()

export const newAddressRouter = t.router({
  postNewAddress: t.procedure
    .input(NewAddressRequestSchema)
    .output(NewAddressSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
