import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { DbaasExternalIntegrationSchema, DbaasServiceNameSchema } from '../components'

const t = initTRPC.create()

export const dbaasExternalIntegrationsRouter = t.router({
  getDbaasExternalIntegrationsServiceName: t.procedure
    .input(v.object({ 'service-name': DbaasServiceNameSchema }))
    .output(
      v.partial(v.object({ 'external-integrations': v.array(DbaasExternalIntegrationSchema) })),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
