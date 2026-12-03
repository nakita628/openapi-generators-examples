import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { ListJournalS3ExportsResponseSchema } from '../components'

const t = initTRPC.create()

export const journalS3ExportsRouter = t.router({
  getJournalS3Exports: t.procedure
    .input(
      z.object({
        max_results: z.int().min(1).max(100).exactOptional(),
        next_token: z
          .string()
          .regex(/^[A-Za-z-0-9+\/=]+$/)
          .min(4)
          .max(1024)
          .exactOptional(),
        MaxResults: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
      }),
    )
    .output(ListJournalS3ExportsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
