import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { PostRequestSchema, TopicSentimentResponseSchema } from '../components'

const t = initTRPC.create()

export const topicSentimentRouter = t.router({
  postTopicSentiment: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          domain: Schema.optionalKey(Schema.Literals(['Ecom', 'Employee', 'Hotel', 'Restaurant'])),
          body: PostRequestSchema,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(TopicSentimentResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
