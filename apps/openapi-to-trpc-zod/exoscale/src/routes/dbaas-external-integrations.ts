import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { DbaasExternalIntegrationSchema, DbaasServiceNameSchema } from '../components'

const t = initTRPC.create()

export const dbaasExternalIntegrationsRouter = t.router({
  getDbaasExternalIntegrationsServiceName: t.procedure
    .input(z.object({ 'service-name': DbaasServiceNameSchema }))
    .output(
      z.object({
        'external-integrations': z.array(DbaasExternalIntegrationSchema).exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
