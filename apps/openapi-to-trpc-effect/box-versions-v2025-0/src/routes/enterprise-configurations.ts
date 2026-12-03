import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { EnterpriseConfigurationSchema } from '../components'

const t = initTRPC.create()

export const enterpriseConfigurationsRouter = t.router({
  getEnterpriseConfigurationsEnterpriseId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ enterprise_id: Schema.String, categories: Schema.Array(Schema.String) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(EnterpriseConfigurationSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
