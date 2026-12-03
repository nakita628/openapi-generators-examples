import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { JournalsSchema } from '../components'

const t = initTRPC.create()

export const JournalsRouter = t.router({
  getJournals: t.procedure
    .input(z.object({ offset: z.int().exactOptional(), paymentsOnly: z.boolean().exactOptional() }))
    .output(JournalsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getJournalsJournalID: t.procedure
    .input(z.object({ JournalID: z.uuid() }))
    .output(JournalsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getJournalsJournalNumber: t.procedure
    .input(z.object({ JournalNumber: z.int() }))
    .output(JournalsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
