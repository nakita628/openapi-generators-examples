import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  ListTagsForResourceResponseSchema,
  StringSchema,
  TagResourceResponseSchema,
  UntagResourceResponseSchema,
} from '../components'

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
          tags: Schema.Record(Schema.String, StringSchema).annotate({
            description: ' The list of tags that are added to the specified resource. ',
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(TagResourceResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteTagsResourceArnTagKeys: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ resourceArn: Schema.String, tagKeys: Schema.Array(StringSchema) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(UntagResourceResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
