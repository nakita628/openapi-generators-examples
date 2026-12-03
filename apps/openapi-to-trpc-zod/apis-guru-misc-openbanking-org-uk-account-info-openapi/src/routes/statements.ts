import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { OBReadStatement2Schema } from '../components'

const t = initTRPC.create()

export const statementsRouter = t.router({
  getStatements: t.procedure
    .input(
      z.object({
        fromStatementDateTime: z.iso.datetime({ offset: true }).exactOptional(),
        toStatementDateTime: z.iso.datetime({ offset: true }).exactOptional(),
      }),
    )
    .output(OBReadStatement2Schema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
