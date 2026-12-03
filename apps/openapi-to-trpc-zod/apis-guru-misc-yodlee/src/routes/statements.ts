import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { StatementResponseSchema } from '../components'

const t = initTRPC.create()

export const statementsRouter = t.router({
  getStatements: t.procedure
    .input(
      z.object({
        accountId: z.string().exactOptional(),
        container: z.string().exactOptional(),
        fromDate: z.string().exactOptional(),
        isLatest: z.string().exactOptional(),
        status: z.string().exactOptional(),
      }),
    )
    .output(StatementResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
