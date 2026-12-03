import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { DbaasExternalIntegrationSchema } from '../components'

const t = initTRPC.create()

export const dbaasExternalIntegrationRouter = t.router({
  getDbaasExternalIntegrationIntegrationId: t.procedure
    .input(z.object({ 'integration-id': z.uuid() }))
    .output(DbaasExternalIntegrationSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
