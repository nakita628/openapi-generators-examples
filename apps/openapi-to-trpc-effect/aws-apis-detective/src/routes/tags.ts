import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  ListTagsForResourceResponseSchema,
  TagKeySchema,
  TagResourceResponseSchema,
  TagValueSchema,
  UntagResourceResponseSchema,
} from '../components'

const t = initTRPC.create()

export const tagsRouter = t.router({
  getTagsResourceArn: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ResourceArn: Schema.String.check(
            Schema.isPattern(
              /^arn:aws[-\w]{0,10}?:detective:[-\w]{2,20}?:\d{12}?:graph:[abcdef\d]{32}?$/,
            ),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ListTagsForResourceResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTagsResourceArn: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ResourceArn: Schema.String.check(
            Schema.isPattern(
              /^arn:aws[-\w]{0,10}?:detective:[-\w]{2,20}?:\d{12}?:graph:[abcdef\d]{32}?$/,
            ),
          ),
          Tags: Schema.Record(Schema.String, TagValueSchema).annotate({
            description:
              'The tags to assign to the behavior graph. You can add up to 50 tags. For each tag, you provide the tag key and the tag value. Each tag key can contain up to 128 characters. Each tag value can contain up to 256 characters.',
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
        Schema.Struct({
          ResourceArn: Schema.String.check(
            Schema.isPattern(
              /^arn:aws[-\w]{0,10}?:detective:[-\w]{2,20}?:\d{12}?:graph:[abcdef\d]{32}?$/,
            ),
          ),
          tagKeys: Schema.Array(TagKeySchema).check(Schema.isMinLength(1), Schema.isMaxLength(50)),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(UntagResourceResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
