import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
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
      v.object({
        resourceArn: v.pipe(
          v.string(),
          v.regex(/^arn:.+:.+:.+:.+:.+/),
          v.minCodePoints(1),
          v.maxCodePoints(1011),
        ),
      }),
    )
    .output(ListTagsForResourceResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTagsResourceArn: t.procedure
    .input(
      v.object({
        resourceArn: v.pipe(
          v.string(),
          v.regex(/^arn:.+:.+:.+:.+:.+/),
          v.minCodePoints(1),
          v.maxCodePoints(1011),
        ),
        Tags: v.pipe(
          v.record(v.string(), TagValueSchema),
          v.description(
            'The tags to assign to the specified resource. Tag values can be empty, for example, <code>"MyTagKey" : ""</code>. You can specify multiple key-value pairs in a single request, with an overall maximum of 50 tags added to each resource.',
          ),
        ),
      }),
    )
    .output(TagResourceResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteTagsResourceArnTagKeys: t.procedure
    .input(
      v.object({
        resourceArn: v.pipe(
          v.string(),
          v.regex(/^arn:.+:.+:.+:.+:.+/),
          v.minCodePoints(1),
          v.maxCodePoints(1011),
        ),
        tagKeys: v.pipe(v.array(TagKeySchema), v.minLength(0), v.maxLength(200)),
      }),
    )
    .output(UntagResourceResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
