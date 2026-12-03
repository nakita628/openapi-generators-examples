import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { CashValidationResponseSchema } from '../components'

const t = initTRPC.create()

export const CashValidationRouter = t.router({
  getCashValidation: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          balanceDate: Schema.optionalKey(Schema.String),
          asAtSystemDate: Schema.optionalKey(Schema.String),
          beginDate: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(CashValidationResponseSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
