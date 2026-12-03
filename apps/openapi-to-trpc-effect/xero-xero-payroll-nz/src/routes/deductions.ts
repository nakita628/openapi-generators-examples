import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { DeductionObjectSchema, DeductionSchema, DeductionsSchema } from '../components'

const t = initTRPC.create()

export const DeductionsRouter = t.router({
  getDeductions: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ page: Schema.optionalKey(Schema.Number.check(Schema.isInt())) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(DeductionsSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDeductions: t.procedure
    .input(Schema.toStandardSchemaV1(DeductionSchema))
    .output(Schema.toStandardSchemaV1(DeductionObjectSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDeductionsDeductionId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ deductionId: Schema.String.check(Schema.isUUID()) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(DeductionObjectSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
