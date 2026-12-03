import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { EnvImpactReportSchema } from '../components'

const t = initTRPC.create()

export const envImpactRouter = t.router({
  getEnvImpactPeriod: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ period: Schema.String })))
    .output(Schema.toStandardSchemaV1(EnvImpactReportSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
