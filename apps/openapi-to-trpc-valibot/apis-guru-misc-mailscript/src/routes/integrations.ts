import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { GetAllIntegrationsResponseSchema } from '../components'

const t = initTRPC.create()

export const integrationsRouter = t.router({
  getIntegrations: t.procedure.output(GetAllIntegrationsResponseSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  deleteIntegrationsIntegration: t.procedure
    .input(v.object({ integration: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
