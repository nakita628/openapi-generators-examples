import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { RegionSchema } from '../components'

const t = initTRPC.create()

export const sharedRegionsRouter = t.router({
  getSharedRegions: t.procedure.output(z.array(RegionSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
