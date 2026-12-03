import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { TagKeySchema, UntagResourceResponseSchema } from '../components'

const t = initTRPC.create()

export const untagRouter = t.router({
  postUntag: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          resourceArn: Schema.String.annotate({ description: 'The ARN of the resource.' }),
          tagKeys: Schema.Array(TagKeySchema).annotate({
            description: 'A list of the keys of the tags to be removed from the resource.',
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(UntagResourceResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
