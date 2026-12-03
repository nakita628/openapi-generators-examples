import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const suggestRouter = t.router({
  getSuggestV1Type: t.procedure
    .input(
      z.object({
        type: z.enum(['entity', 'category', 'publisher', 'dataset', 'question']),
        query: z.string(),
        limit: z.number().default(5).exactOptional(),
        variable_id: z.string().exactOptional(),
        app_token: z.string().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
