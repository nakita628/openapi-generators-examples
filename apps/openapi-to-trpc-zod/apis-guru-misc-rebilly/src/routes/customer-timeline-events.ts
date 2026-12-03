import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { CustomerTimelineSchema } from '../components'

const t = initTRPC.create()

export const customerTimelineEventsRouter = t.router({
  getCustomerTimelineEvents: t.procedure
    .input(
      z.object({
        limit: z.int().min(0).max(1000).exactOptional(),
        offset: z.int().min(0).exactOptional(),
        filter: z.string().exactOptional(),
      }),
    )
    .output(z.array(CustomerTimelineSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
