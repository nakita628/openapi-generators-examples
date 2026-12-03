import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const constantsRouter = t.router({
  getConstantsResource: t.procedure
    .input(z.object({ resource: z.string() }))
    .output(
      z
        .xor([
          z.record(z.string(), z.any()),
          z.array(z.xor([z.record(z.string(), z.any()), z.int()])),
        ])
        .nullable(),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
