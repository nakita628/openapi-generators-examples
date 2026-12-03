import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const servicesRouter = t.router({
  postServicesCollector: t.procedure
    .input(z.object({ app_identifiant: z.string(), collector_key: z.string(), invoice: z.file() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicesViesSiren: t.procedure.input(z.object({ siren: z.string() })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
