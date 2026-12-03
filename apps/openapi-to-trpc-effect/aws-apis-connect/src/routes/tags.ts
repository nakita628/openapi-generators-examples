import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { ListTagsForResourceResponseSchema, TagKeySchema, TagValueSchema } from '../components'

const t = initTRPC.create()

export const tagsRouter = t.router({
  getTagsResourceArn: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ resourceArn: Schema.String })))
    .output(Schema.toStandardSchemaV1(ListTagsForResourceResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTagsResourceArn: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          resourceArn: Schema.String,
          tags: Schema.Record(Schema.String, TagValueSchema).annotate({
            description:
              'The tags used to organize, track, or control access for this resource. For example, { "tags": {"key1":"value1", "key2":"value2"} }.',
          }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteTagsResourceArnTagKeys: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          resourceArn: Schema.String,
          tagKeys: Schema.Array(TagKeySchema).check(Schema.isMinLength(1), Schema.isMaxLength(50)),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
