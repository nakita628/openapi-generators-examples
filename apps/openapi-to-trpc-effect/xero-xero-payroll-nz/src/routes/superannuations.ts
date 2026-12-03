import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { BenefitSchema, SuperannuationObjectSchema, SuperannuationsSchema } from '../components'

const t = initTRPC.create()

export const SuperannuationsRouter = t.router({
  getSuperannuations: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ page: Schema.optionalKey(Schema.Number.check(Schema.isInt())) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(SuperannuationsSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSuperannuations: t.procedure
    .input(Schema.toStandardSchemaV1(BenefitSchema))
    .output(Schema.toStandardSchemaV1(SuperannuationObjectSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSuperannuationsSuperannuationID: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ SuperannuationID: Schema.String.check(Schema.isUUID()) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(SuperannuationObjectSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
