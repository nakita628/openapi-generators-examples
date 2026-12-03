import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { BenefitObjectSchema, BenefitSchema, BenefitsSchema } from '../components'

const t = initTRPC.create()

export const BenefitsRouter = t.router({
  getBenefits: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ page: Schema.optionalKey(Schema.Number.check(Schema.isInt())) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(BenefitsSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postBenefits: t.procedure
    .input(Schema.toStandardSchemaV1(BenefitSchema))
    .output(Schema.toStandardSchemaV1(BenefitObjectSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBenefitsId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })))
    .output(Schema.toStandardSchemaV1(BenefitObjectSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
