import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const reactionsGetRouter = t.router({
  getReactionsGet: t.procedure
    .input(
      z.object({
        token: z.string(),
        channel: z.string().exactOptional(),
        file: z.string().exactOptional(),
        file_comment: z.string().exactOptional(),
        full: z.boolean().exactOptional(),
        timestamp: z.string().exactOptional(),
      }),
    )
    .output(
      z
        .object({})
        .meta({ description: 'Schema for successful response from reactions.get method' }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
