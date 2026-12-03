import { initTRPC, TRPCError } from '@trpc/server'
import { InitializeServiceResponseSchema } from '../components'

const t = initTRPC.create()

export const InitializeServiceRouter = t.router({
  postInitializeService: t.procedure.output(InitializeServiceResponseSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
