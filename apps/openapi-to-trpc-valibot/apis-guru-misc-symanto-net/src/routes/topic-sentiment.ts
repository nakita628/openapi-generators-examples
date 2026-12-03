import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { PostRequestSchema, TopicSentimentResponseSchema } from '../components'

const t = initTRPC.create()

export const topicSentimentRouter = t.router({
  postTopicSentiment: t.procedure
    .input(
      v.object({
        domain: v.optional(v.picklist(['Ecom', 'Employee', 'Hotel', 'Restaurant'])),
        body: PostRequestSchema,
      }),
    )
    .output(TopicSentimentResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
