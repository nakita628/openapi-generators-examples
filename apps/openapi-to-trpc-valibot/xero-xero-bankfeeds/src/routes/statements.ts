import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { StatementSchema, StatementsSchema } from '../components'

const t = initTRPC.create()

export const StatementsRouter = t.router({
  getStatements: t.procedure
    .input(
      v.partial(
        v.object({
          page: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          pageSize: v.pipe(
            v.number(),
            v.integer(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        }),
      ),
    )
    .output(StatementsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postStatements: t.procedure
    .input(StatementsSchema)
    .output(StatementsSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getStatementsStatementId: t.procedure
    .input(
      v.object({
        statementId: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    )
    .output(StatementSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
