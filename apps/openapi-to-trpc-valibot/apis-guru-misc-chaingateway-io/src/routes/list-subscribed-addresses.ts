import { initTRPC, TRPCError } from '@trpc/server'
import { ListSubscribedAddressesSchema } from '../components'

const t = initTRPC.create()

export const listSubscribedAddressesRouter = t.router({
  postListSubscribedAddresses: t.procedure.output(ListSubscribedAddressesSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
