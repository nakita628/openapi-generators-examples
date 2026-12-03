import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { QuotaSchema } from '../components'

const t = initTRPC.create()

export const quotaRouter = t.router({
  getQuotaEntity: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ entity: Schema.String })))
    .output(Schema.toStandardSchemaV1(QuotaSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getQuota: t.procedure
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({ quotas: Schema.optionalKey(Schema.Array(QuotaSchema)) }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
