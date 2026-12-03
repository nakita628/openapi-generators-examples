import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { ListJournalS3ExportsResponseSchema } from '../components'

const t = initTRPC.create()

export const journalS3ExportsRouter = t.router({
  getJournalS3Exports: t.procedure
    .input(
      v.partial(
        v.object({
          max_results: v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(100)),
          next_token: v.pipe(
            v.string(),
            v.regex(/^[A-Za-z-0-9+\/=]+$/),
            v.minCodePoints(4),
            v.maxCodePoints(1024),
          ),
          MaxResults: v.string(),
          NextToken: v.string(),
        }),
      ),
    )
    .output(ListJournalS3ExportsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
