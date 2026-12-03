import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const timeRouter = t.router({
  getTime: t.procedure
    .input(z.object({ format: z.enum(['json', 'jsonp', 'msgpack', 'html']).exactOptional() }))
    .output(z.array(z.int()))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
