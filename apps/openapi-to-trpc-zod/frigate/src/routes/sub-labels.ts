import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const subLabelsRouter = t.router({
  getSubLabels: t.procedure
    .input(z.object({ split_joined: z.union([z.int(), z.null()]).exactOptional() }))
    .output(z.any())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
