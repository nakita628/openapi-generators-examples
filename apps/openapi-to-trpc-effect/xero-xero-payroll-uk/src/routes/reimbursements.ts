import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { ReimbursementObjectSchema, ReimbursementSchema, ReimbursementsSchema } from '../components'

const t = initTRPC.create()

export const ReimbursementsRouter = t.router({
  getReimbursements: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ page: Schema.optionalKey(Schema.Number.check(Schema.isInt())) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ReimbursementsSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postReimbursements: t.procedure
    .input(Schema.toStandardSchemaV1(ReimbursementSchema))
    .output(Schema.toStandardSchemaV1(ReimbursementObjectSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReimbursementsReimbursementID: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ ReimbursementID: Schema.String.check(Schema.isUUID()) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ReimbursementObjectSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
