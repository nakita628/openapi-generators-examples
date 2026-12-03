import { initTRPC, TRPCError } from '@trpc/server'
import { DistributionsResponseSchema } from '../components'

const t = initTRPC.create()

export const distributionsRouter = t.router({
  getDistributions: t.procedure.output(DistributionsResponseSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
