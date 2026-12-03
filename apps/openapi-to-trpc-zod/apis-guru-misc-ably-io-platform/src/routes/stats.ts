import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const statsRouter = t.router({
  getStats: t.procedure
    .input(
      z.object({
        format: z.enum(['json', 'jsonp', 'msgpack', 'html']).exactOptional(),
        start: z.string().exactOptional(),
        limit: z.int().default(100).exactOptional(),
        end: z.string().default('now').exactOptional(),
        direction: z.enum(['forwards', 'backwards']).default('backwards').exactOptional(),
        unit: z.enum(['minute', 'hour', 'day', 'month']).default('minute').exactOptional(),
      }),
    )
    .output(z.object({}))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
