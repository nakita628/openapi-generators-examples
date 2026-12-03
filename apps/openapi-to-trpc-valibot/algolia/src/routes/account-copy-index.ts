import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const accountCopyIndexRouter = t.router({
  getAccountCopyIndex: t.procedure
    .input(
      v.object({
        sourceIndexName: v.string(),
        destinationAppID: v.string(),
        destinationApiKey: v.string(),
        destinationIndexName: v.string(),
        batchSize: v.optional(v.pipe(v.number(), v.integer()), 1000),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
