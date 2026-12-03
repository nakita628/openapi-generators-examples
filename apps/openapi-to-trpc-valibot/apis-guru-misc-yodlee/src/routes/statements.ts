import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { StatementResponseSchema } from '../components'

const t = initTRPC.create()

export const statementsRouter = t.router({
  getStatements: t.procedure
    .input(
      v.partial(
        v.object({
          accountId: v.string(),
          container: v.string(),
          fromDate: v.string(),
          isLatest: v.string(),
          status: v.string(),
        }),
      ),
    )
    .output(StatementResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
