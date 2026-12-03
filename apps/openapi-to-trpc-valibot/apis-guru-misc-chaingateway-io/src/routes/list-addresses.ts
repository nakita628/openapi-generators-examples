import { initTRPC, TRPCError } from '@trpc/server'
import { ListAddressesSchema } from '../components'

const t = initTRPC.create()

export const listAddressesRouter = t.router({
  postListAddresses: t.procedure.output(ListAddressesSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
