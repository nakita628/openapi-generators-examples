import { initTRPC, TRPCError } from '@trpc/server'
import { PetSchema } from '../components'

const t = initTRPC.create()

export const xExplorerEnabledRouter = t.router({
  postXExplorerEnabled: t.procedure.input(PetSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  patchXExplorerEnabled: t.procedure.input(PetSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
