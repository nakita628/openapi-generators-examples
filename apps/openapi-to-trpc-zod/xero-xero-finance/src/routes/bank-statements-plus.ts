import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { BankStatementAccountingResponseSchema } from '../components'

const t = initTRPC.create()

export const BankStatementsPlusRouter = t.router({
  getBankStatementsPlusStatements: t.procedure
    .input(
      z.object({
        BankAccountID: z.uuid(),
        FromDate: z.string().meta({ examples: ['2020-07-01'] }),
        ToDate: z.string().meta({ examples: ['2021-06-30'] }),
        SummaryOnly: z.boolean().exactOptional(),
      }),
    )
    .output(BankStatementAccountingResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
