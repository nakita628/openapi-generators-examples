import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { CustomerTimelineCustomEventSchema } from '../components'

const t = initTRPC.create()

export const customerTimelineCustomEventsRouter = t.router({
  getCustomerTimelineCustomEvents: t.procedure
    .input(
      v.partial(
        v.object({
          limit: v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(1000)),
          offset: v.pipe(v.number(), v.integer(), v.minValue(0)),
          filter: v.string(),
        }),
      ),
    )
    .output(v.array(CustomerTimelineCustomEventSchema))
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
    .input(v.object({ id: v.pipe(v.string(), v.regex(/^[@~\-\.\w]+$/), v.maxCodePoints(50)) }))
    .output(CustomerTimelineCustomEventSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
