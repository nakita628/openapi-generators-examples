import { initTRPC, TRPCError } from '@trpc/server'
import { MenuIngestionCompleteSchema } from '../components'

const t = initTRPC.create()

export const menuIngestionCompleteRouter = t.router({
  postMenuIngestionComplete: t.procedure.input(MenuIngestionCompleteSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
