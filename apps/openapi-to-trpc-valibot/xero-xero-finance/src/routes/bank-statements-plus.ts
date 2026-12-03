import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { BankStatementAccountingResponseSchema } from '../components'

const t = initTRPC.create()

export const BankStatementsPlusRouter = t.router({
  getBankStatementsPlusStatements: t.procedure
    .input(
      v.object({
        BankAccountID: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        FromDate: v.pipe(v.string(), v.metadata({ examples: ['2020-07-01'] })),
        ToDate: v.pipe(v.string(), v.metadata({ examples: ['2021-06-30'] })),
        SummaryOnly: v.optional(v.boolean()),
      }),
    )
    .output(BankStatementAccountingResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
