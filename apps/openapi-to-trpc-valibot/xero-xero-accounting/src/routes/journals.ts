import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { JournalsSchema } from '../components'

const t = initTRPC.create()

export const JournalsRouter = t.router({
  getJournals: t.procedure
    .input(
      v.partial(v.object({ offset: v.pipe(v.number(), v.integer()), paymentsOnly: v.boolean() })),
    )
    .output(JournalsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getJournalsJournalID: t.procedure
    .input(
      v.object({
        JournalID: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    )
    .output(JournalsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getJournalsJournalNumber: t.procedure
    .input(v.object({ JournalNumber: v.pipe(v.number(), v.integer()) }))
    .output(JournalsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
