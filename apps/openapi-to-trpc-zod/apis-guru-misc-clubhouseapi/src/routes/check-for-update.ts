import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const checkForUpdateRouter = t.router({
  getCheckForUpdate: t.procedure
    .input(z.object({ is_testflight: z.int().exactOptional() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
