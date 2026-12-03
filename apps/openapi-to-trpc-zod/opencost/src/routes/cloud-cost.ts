import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { CloudCostResponseSchema } from '../components'

const t = initTRPC.create()

export const cloudCostRouter = t.router({
  getCloudCost: t.procedure
    .input(z.object({ window: z.string() }))
    .output(CloudCostResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
