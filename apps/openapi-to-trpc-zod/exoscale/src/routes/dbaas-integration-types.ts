import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { DbaasIntegrationTypeSchema } from '../components'

const t = initTRPC.create()

export const dbaasIntegrationTypesRouter = t.router({
  getDbaasIntegrationTypes: t.procedure
    .output(
      z.object({ 'dbaas-integration-types': z.array(DbaasIntegrationTypeSchema).exactOptional() }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
