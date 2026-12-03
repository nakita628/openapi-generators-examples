import { initTRPC, TRPCError } from '@trpc/server'
import { GetServicesInScopeResponseSchema } from '../components'

const t = initTRPC.create()

export const servicesRouter = t.router({
  getServices: t.procedure.output(GetServicesInScopeResponseSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
