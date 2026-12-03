import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { SpotMarketRequestSchema } from '../components'

const t = initTRPC.create()

export const spotMarketRequestsRouter = t.router({
  getSpotMarketRequestsId: t.procedure
    .input(z.object({ id: z.uuid(), include: z.array(z.string()).exactOptional() }))
    .output(SpotMarketRequestSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSpotMarketRequestsId: t.procedure
    .input(z.object({ id: z.uuid(), force_termination: z.boolean().exactOptional() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
