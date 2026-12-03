import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { StringSchema, TagSchema } from '../components'

const t = initTRPC.create()

export const ActionCreateEventSubscriptionRouter = t.router({
  getActionCreateEventSubscription: t.procedure
    .input(
      v.object({
        SubscriptionName: v.string(),
        SnsTopicArn: v.string(),
        SourceType: v.optional(v.string()),
        EventCategories: v.optional(v.array(v.intersect([StringSchema, v.any()]))),
        SourceIds: v.optional(v.array(v.intersect([StringSchema, v.any()]))),
        Enabled: v.optional(v.boolean()),
        Tags: v.optional(
          v.pipe(
            v.array(v.intersect([TagSchema, v.any()])),
            v.description(
              'A list of tags. For more information, see <a href="https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/USER_Tagging.html">Tagging Amazon RDS Resources</a> in the <i>Amazon RDS User Guide.</i> ',
            ),
          ),
        ),
        Action: v.literal('CreateEventSubscription'),
        Version: v.literal('2014-10-31'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionCreateEventSubscription: t.procedure
    .input(
      v.object({ Action: v.literal('CreateEventSubscription'), Version: v.literal('2014-10-31') }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
