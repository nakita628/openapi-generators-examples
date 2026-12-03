import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const timestagsRouter = t.router({
  getTimestags: t.procedure
    .input(
      z.object({
        query: z.string(),
        filter: z.enum(['Des', 'Geo', 'Org', 'Per']).exactOptional(),
        max: z.int().default(10).exactOptional(),
      }),
    )
    .output(z.array(z.array(z.string())))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
