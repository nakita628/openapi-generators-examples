import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { TagResourceResponseSchema, TagValueSchema } from '../components'

const t = initTRPC.create()

export const TagResourceRouter = t.router({
  postTagResource: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          resourceArn: Schema.String.check(
            Schema.isPattern(
              /arn:aws:[a-z]+:([a-z]{2}-[a-z]+-\d{1}|):(\d{12}):savingsplan\/([0-9a-f]{8}-[0-9a-f]{4}-[1-5][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12})$/,
            ),
          ).annotate({ description: 'The Amazon Resource Name (ARN) of the resource.' }),
          tags: Schema.Record(Schema.String, TagValueSchema).annotate({
            description:
              'One or more tags. For example, { "tags": {"key1":"value1", "key2":"value2"} }.',
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(TagResourceResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
