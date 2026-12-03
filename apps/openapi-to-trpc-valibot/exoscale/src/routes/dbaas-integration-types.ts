import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { DbaasIntegrationTypeSchema } from '../components'

const t = initTRPC.create()

export const dbaasIntegrationTypesRouter = t.router({
  getDbaasIntegrationTypes: t.procedure
    .output(v.partial(v.object({ 'dbaas-integration-types': v.array(DbaasIntegrationTypeSchema) })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
