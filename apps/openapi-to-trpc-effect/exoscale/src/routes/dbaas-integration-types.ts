import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { DbaasIntegrationTypeSchema } from '../components'

const t = initTRPC.create()

export const dbaasIntegrationTypesRouter = t.router({
  getDbaasIntegrationTypes: t.procedure
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'dbaas-integration-types': Schema.optionalKey(Schema.Array(DbaasIntegrationTypeSchema)),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
