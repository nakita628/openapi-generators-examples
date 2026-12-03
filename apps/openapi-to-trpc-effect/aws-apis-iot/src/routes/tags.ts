import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { TagResourceResponseSchema, TagSchema } from '../components'

const t = initTRPC.create()

export const tagsRouter = t.router({
  postTags: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          resourceArn: Schema.String.annotate({ description: 'The ARN of the resource.' }),
          tags: Schema.Array(TagSchema).annotate({
            description: 'The new or modified tags for the resource.',
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(TagResourceResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
