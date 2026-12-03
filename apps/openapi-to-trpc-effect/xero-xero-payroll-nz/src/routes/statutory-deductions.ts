import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { StatutoryDeductionObjectSchema, StatutoryDeductionsSchema } from '../components'

const t = initTRPC.create()

export const StatutoryDeductionsRouter = t.router({
  getStatutoryDeductions: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ page: Schema.optionalKey(Schema.Number.check(Schema.isInt())) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(StatutoryDeductionsSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getStatutoryDeductionsId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })))
    .output(Schema.toStandardSchemaV1(StatutoryDeductionObjectSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
