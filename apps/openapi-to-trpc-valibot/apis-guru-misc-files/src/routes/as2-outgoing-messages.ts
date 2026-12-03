import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { As2OutgoingMessageEntitySchema } from '../components'

const t = initTRPC.create()

export const as2OutgoingMessagesRouter = t.router({
  getAs2OutgoingMessages: t.procedure
    .input(
      v.partial(
        v.object({
          cursor: v.string(),
          per_page: v.pipe(
            v.number(),
            v.integer(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
          sort_by: v.object({}),
          filter: v.object({}),
          filter_gt: v.object({}),
          filter_gteq: v.object({}),
          filter_like: v.object({}),
          filter_lt: v.object({}),
          filter_lteq: v.object({}),
          as2_partner_id: v.pipe(
            v.number(),
            v.integer(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        }),
      ),
    )
    .output(v.array(As2OutgoingMessageEntitySchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
