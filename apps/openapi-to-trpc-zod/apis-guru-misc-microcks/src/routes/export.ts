import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const exportRouter = t.router({
  getExport: t.procedure
    .input(z.object({ serviceIds: z.array(z.string()) }))
    .output(z.file())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
