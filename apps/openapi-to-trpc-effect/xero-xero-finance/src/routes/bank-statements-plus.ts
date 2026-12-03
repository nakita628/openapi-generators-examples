import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { BankStatementAccountingResponseSchema } from '../components'

const t = initTRPC.create()

export const BankStatementsPlusRouter = t.router({
  getBankStatementsPlusStatements: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          BankAccountID: Schema.String.check(Schema.isUUID()),
          FromDate: Schema.String.annotate({ jsonSchemaExamples: ['2020-07-01'] }),
          ToDate: Schema.String.annotate({ jsonSchemaExamples: ['2021-06-30'] }),
          SummaryOnly: Schema.optionalKey(Schema.Boolean),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(BankStatementAccountingResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
