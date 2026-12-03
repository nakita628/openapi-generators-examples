import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { CustomerTimelineCustomEventSchema } from '../components'

const t = initTRPC.create()

export const customerTimelineCustomEventsRouter = t.router({
  getCustomerTimelineCustomEvents: t.procedure
    .input(
      z.object({
        limit: z.int().min(0).max(1000).exactOptional(),
        offset: z.int().min(0).exactOptional(),
        filter: z.string().exactOptional(),
      }),
    )
    .output(z.array(CustomerTimelineCustomEventSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCustomerTimelineCustomEvents: t.procedure
    .input(CustomerTimelineCustomEventSchema)
    .output(CustomerTimelineCustomEventSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCustomerTimelineCustomEventsId: t.procedure
    .input(
      z.object({
        id: z
          .string()
          .regex(/^[@~\-\.\w]+$/)
          .max(50),
      }),
    )
    .output(CustomerTimelineCustomEventSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
