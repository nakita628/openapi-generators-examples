import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const fontRouter = t.router({
  getFontFontstackStartEnd: t.procedure
    .input(z.object({ fontstack: z.string(), start: z.int32().min(0), end: z.int32().min(0) }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
