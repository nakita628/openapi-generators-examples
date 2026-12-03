import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const getServiceDetailsByIDRouter = t.router({
  getGetServiceDetailsByIDServiceID: t.procedure
    .input(z.object({ serviceID: z.string(), apiKey: z.string() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
