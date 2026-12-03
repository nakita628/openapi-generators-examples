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
      v.object({ ResourceArn: v.pipe(v.string(), v.minCodePoints(20), v.maxCodePoints(2048)) }),
    )
    .output(ListTagsForResourceResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTagsResourceArn: t.procedure
    .input(
      v.object({
        ResourceArn: v.pipe(v.string(), v.minCodePoints(20), v.maxCodePoints(2048)),
        Tags: v.pipe(
          v.record(v.string(), TagValueSchema),
          v.description('The tags to add to the resource. A tag is a key-value pair.'),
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
        ResourceArn: v.pipe(v.string(), v.minCodePoints(20), v.maxCodePoints(2048)),
        tagKeys: v.pipe(v.array(TagKeySchema), v.minLength(1), v.maxLength(50)),
      }),
    )
    .output(UntagResourceResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
