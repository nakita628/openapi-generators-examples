import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const subscriptionRouter = t.router({
  getSubscriptionStatusGet: t.procedure
    .input(
      v.partial(
        v.object({
          subscription_group_id: v.pipe(
            v.string(),
            v.metadata({ examples: ['{{subscription_group_id}}'] }),
          ),
          external_id: v.pipe(v.string(), v.metadata({ examples: ['{{external_identifier}}'] })),
          phone: v.pipe(v.string(), v.metadata({ examples: ['+11112223333'] })),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSubscriptionUserStatus: t.procedure
    .input(
      v.partial(
        v.object({
          external_id: v.pipe(v.string(), v.metadata({ examples: ['{{external_id}}'] })),
          limit: v.pipe(v.string(), v.metadata({ examples: ['100'] })),
          offset: v.pipe(v.string(), v.metadata({ examples: ['1'] })),
          phone: v.pipe(v.string(), v.metadata({ examples: ['+11112223333'] })),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
