import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { CloudCostResponseSchema } from '../components'

const t = initTRPC.create()

export const cloudCostRouter = t.router({
  getCloudCost: t.procedure
    .input(v.object({ window: v.string() }))
    .output(CloudCostResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
