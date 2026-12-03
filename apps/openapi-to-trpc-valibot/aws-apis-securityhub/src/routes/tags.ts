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
    .input(v.object({ ResourceArn: v.pipe(v.string(), v.regex(/^arn:aws:securityhub:.*/)) }))
    .output(ListTagsForResourceResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTagsResourceArn: t.procedure
    .input(
      v.object({
        ResourceArn: v.pipe(v.string(), v.regex(/^arn:aws:securityhub:.*/)),
        Tags: v.pipe(
          v.record(v.string(), TagValueSchema),
          v.description(
            'The tags to add to the resource. You can add up to 50 tags at a time. The tag keys can be no longer than 128 characters. The tag values can be no longer than 256 characters.',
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
        ResourceArn: v.pipe(v.string(), v.regex(/^arn:aws:securityhub:.*/)),
        tagKeys: v.pipe(v.array(TagKeySchema), v.minLength(1), v.maxLength(50)),
      }),
    )
    .output(UntagResourceResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
