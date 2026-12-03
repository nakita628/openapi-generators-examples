import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { PostRequestSchema, TopicSentimentResponseSchema } from '../components'

const t = initTRPC.create()

export const topicSentimentRouter = t.router({
  postTopicSentiment: t.procedure
    .input(
      z.object({
        domain: z.enum(['Ecom', 'Employee', 'Hotel', 'Restaurant']).exactOptional(),
        body: PostRequestSchema,
      }),
    )
    .output(TopicSentimentResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
