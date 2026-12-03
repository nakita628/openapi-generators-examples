import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import {
  ListTagsForResourceResponseSchema,
  StringSchema,
  TagResourceResponseSchema,
  UntagResourceResponseSchema,
} from '../components'

const t = initTRPC.create()

export const tagsRouter = t.router({
  getTagsResourceArn: t.procedure
    .input(v.object({ resourceArn: v.string() }))
    .output(ListTagsForResourceResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTagsResourceArn: t.procedure
    .input(
      v.object({
        resourceArn: v.string(),
        tags: v.pipe(
          v.record(v.string(), StringSchema),
          v.description(
            'A string-to-string map of key-value pairs that specifies the tags (keys and values) for an Amazon Macie resource.',
          ),
        ),
      }),
    )
    .output(TagResourceResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteTagsResourceArnTagKeys: t.procedure
    .input(v.object({ resourceArn: v.string(), tagKeys: v.array(StringSchema) }))
    .output(UntagResourceResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
