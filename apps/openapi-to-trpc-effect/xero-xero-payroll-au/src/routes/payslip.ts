import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { PayslipLinesSchema, PayslipObjectSchema, PayslipsSchema } from '../components'

const t = initTRPC.create()

export const PayslipRouter = t.router({
  getPayslipPayslipID: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          PayslipID: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['4ff1e5cc-9835-40d5-bb18-09fdb118db9c'],
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PayslipObjectSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPayslipPayslipID: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          PayslipID: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['4ff1e5cc-9835-40d5-bb18-09fdb118db9c'],
          }),
          body: Schema.Array(PayslipLinesSchema),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PayslipsSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
