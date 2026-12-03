import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { DomainSchema } from '../components'

const t = initTRPC.create()

export const domainsRouter = t.router({
  getDomains: t.procedure.output(z.array(DomainSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getDomainsDomainId: t.procedure
    .input(z.object({ domainId: z.uuid() }))
    .output(DomainSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
