import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { RegionSchema } from '../components'

const t = initTRPC.create()

export const sharedRegionsRouter = t.router({
  getSharedRegions: t.procedure.output(v.array(RegionSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
