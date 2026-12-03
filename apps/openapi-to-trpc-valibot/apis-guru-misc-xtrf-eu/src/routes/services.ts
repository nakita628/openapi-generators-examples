import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const servicesRouter = t.router({
  getServicesActive: t.procedure
    .input(v.partial(v.object({ nameEquals: v.string() })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicesAll: t.procedure.input(v.partial(v.object({ nameEquals: v.string() }))).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
