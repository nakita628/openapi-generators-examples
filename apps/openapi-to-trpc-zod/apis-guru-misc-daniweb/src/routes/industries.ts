import { initTRPC, TRPCError } from '@trpc/server'
import { EndpointGetIndustriesSchema } from '../components'

const t = initTRPC.create()

export const industriesRouter = t.router({
  getIndustries: t.procedure.output(EndpointGetIndustriesSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
