import { initTRPC, TRPCError } from '@trpc/server'
import { IntegrationsTokenSchema } from '../components'

const t = initTRPC.create()

export const integrationsRouter = t.router({
  getIntegrationsToken: t.procedure.output(IntegrationsTokenSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
