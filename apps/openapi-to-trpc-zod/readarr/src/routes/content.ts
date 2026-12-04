import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const contentRouter = t.router({
  getContentPath: t.procedure
    .input(z.object({ path: z.string().regex(/^(?!\/*api\/).*/) }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
