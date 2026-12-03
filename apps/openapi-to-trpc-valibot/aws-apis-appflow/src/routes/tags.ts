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
        resourceArn: v.pipe(v.string(), v.regex(/arn:aws:.*:.*:[0-9]+:.*/), v.maxCodePoints(512)),
      }),
    )
    .output(ListTagsForResourceResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTagsResourceArn: t.procedure
    .input(
      v.object({
        resourceArn: v.pipe(v.string(), v.regex(/arn:aws:.*:.*:[0-9]+:.*/), v.maxCodePoints(512)),
        tags: v.pipe(
          v.record(v.string(), TagValueSchema),
          v.description(' The tags used to organize, track, or control access for your flow. '),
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
        resourceArn: v.pipe(v.string(), v.regex(/arn:aws:.*:.*:[0-9]+:.*/), v.maxCodePoints(512)),
        tagKeys: v.pipe(v.array(TagKeySchema), v.minLength(0), v.maxLength(50)),
      }),
    )
    .output(UntagResourceResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
