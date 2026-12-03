import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { StatementSchema, StatementsSchema } from '../components'

const t = initTRPC.create()

export const StatementsRouter = t.router({
  getStatements: t.procedure
    .input(z.object({ page: z.int32().exactOptional(), pageSize: z.int32().exactOptional() }))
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
    .input(z.object({ statementId: z.uuid() }))
    .output(StatementSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
