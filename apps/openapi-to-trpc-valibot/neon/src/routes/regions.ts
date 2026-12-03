import { initTRPC, TRPCError } from '@trpc/server'
import { ActiveRegionsResponseSchema } from '../components'

const t = initTRPC.create()

export const regionsRouter = t.router({
  getRegions: t.procedure.output(ActiveRegionsResponseSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
