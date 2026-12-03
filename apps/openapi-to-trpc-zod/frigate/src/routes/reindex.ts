import { initTRPC, TRPCError } from '@trpc/server'
import { GenericResponseSchema } from '../components'

const t = initTRPC.create()

export const reindexRouter = t.router({
  putReindex: t.procedure.output(GenericResponseSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
