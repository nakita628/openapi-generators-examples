import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { PayslipObjectSchema, PayslipsSchema } from '../components'

const t = initTRPC.create()

export const PayslipsRouter = t.router({
  getPayslips: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          page: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          PayRunID: Schema.String.check(Schema.isUUID()),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PayslipsSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPayslipsPayslipID: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ PayslipID: Schema.String.check(Schema.isUUID()) })),
    )
    .output(Schema.toStandardSchemaV1(PayslipObjectSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
