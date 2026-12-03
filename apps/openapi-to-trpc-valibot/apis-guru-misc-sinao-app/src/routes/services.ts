import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const servicesRouter = t.router({
  postServicesCollector: t.procedure
    .input(v.object({ app_identifiant: v.string(), collector_key: v.string(), invoice: v.file() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicesViesSiren: t.procedure.input(v.object({ siren: v.string() })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
