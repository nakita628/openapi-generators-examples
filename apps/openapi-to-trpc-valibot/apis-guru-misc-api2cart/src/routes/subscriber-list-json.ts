import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { SubscriberSchema } from '../components'

const t = initTRPC.create()

export const subscriberListJsonRouter = t.router({
  getSubscriberListJson: t.procedure
    .input(
      v.object({
        start: v.optional(v.pipe(v.number(), v.integer()), 0),
        count: v.optional(v.pipe(v.number(), v.integer()), 10),
        subscribed: v.optional(v.boolean()),
        store_id: v.optional(v.string()),
        email: v.optional(v.string()),
        params: v.optional(v.string(), 'force_all'),
        exclude: v.optional(v.string()),
        created_from: v.optional(v.string()),
        created_to: v.optional(v.string()),
        modified_from: v.optional(v.string()),
        modified_to: v.optional(v.string()),
        page_cursor: v.optional(v.string()),
        response_fields: v.optional(v.string()),
      }),
    )
    .output(
      v.partial(
        v.object({
          result: v.partial(
            v.object({
              subscribers: v.array(SubscriberSchema),
              total_count: v.pipe(v.number(), v.integer()),
            }),
          ),
          return_code: v.pipe(v.number(), v.integer()),
          return_message: v.string(),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
