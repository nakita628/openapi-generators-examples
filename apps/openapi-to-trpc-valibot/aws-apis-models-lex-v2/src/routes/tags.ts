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
  getTagsResourceARN: t.procedure
    .input(v.object({ resourceARN: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(1011)) }))
    .output(ListTagsForResourceResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTagsResourceARN: t.procedure
    .input(
      v.object({
        resourceARN: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(1011)),
        tags: v.pipe(
          v.record(v.string(), TagValueSchema),
          v.description(
            'A list of tag keys to add to the resource. If a tag key already exists, the existing value is replaced with the new value.',
          ),
        ),
      }),
    )
    .output(TagResourceResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteTagsResourceARNTagKeys: t.procedure
    .input(
      v.object({
        resourceARN: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(1011)),
        tagKeys: v.pipe(v.array(TagKeySchema), v.minLength(0), v.maxLength(200)),
      }),
    )
    .output(UntagResourceResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
