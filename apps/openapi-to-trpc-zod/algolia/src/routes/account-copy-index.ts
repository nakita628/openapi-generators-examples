import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const accountCopyIndexRouter = t.router({
  getAccountCopyIndex: t.procedure
    .input(
      z.object({
        sourceIndexName: z.string(),
        destinationAppID: z.string(),
        destinationApiKey: z.string(),
        destinationIndexName: z.string(),
        batchSize: z.int().default(1000).exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
