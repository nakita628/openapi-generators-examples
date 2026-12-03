import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { CustomerTimelineSchema } from '../components'

const t = initTRPC.create()

export const customerTimelineEventsRouter = t.router({
  getCustomerTimelineEvents: t.procedure
    .input(
      v.partial(
        v.object({
          limit: v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(1000)),
          offset: v.pipe(v.number(), v.integer(), v.minValue(0)),
          filter: v.string(),
        }),
      ),
    )
    .output(v.array(CustomerTimelineSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
