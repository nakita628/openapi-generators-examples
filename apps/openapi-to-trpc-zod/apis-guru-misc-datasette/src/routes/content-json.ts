import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const contentJsonRouter = t.router({
  getContentJson: t.procedure
    .input(z.object({ sql: z.string(), _shape: z.literal('array') }))
    .output(z.array(z.object({})))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
