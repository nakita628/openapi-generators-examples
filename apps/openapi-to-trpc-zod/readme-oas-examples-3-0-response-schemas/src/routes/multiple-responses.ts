import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const multipleResponsesRouter = t.router({
  getMultipleResponsesObject: t.procedure
    .output(z.object({ hello: z.string().exactOptional(), there: z.string().exactOptional() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
