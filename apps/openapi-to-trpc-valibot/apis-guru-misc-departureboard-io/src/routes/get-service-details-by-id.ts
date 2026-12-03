import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const getServiceDetailsByIDRouter = t.router({
  getGetServiceDetailsByIDServiceID: t.procedure
    .input(v.object({ serviceID: v.string(), apiKey: v.string() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
