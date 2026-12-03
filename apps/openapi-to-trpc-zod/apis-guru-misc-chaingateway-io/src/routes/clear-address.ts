import { initTRPC, TRPCError } from '@trpc/server'
import { ClearAddressRequestSchema, ClearAddressSchema } from '../components'

const t = initTRPC.create()

export const clearAddressRouter = t.router({
  postClearAddress: t.procedure
    .input(ClearAddressRequestSchema)
    .output(ClearAddressSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
