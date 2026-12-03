import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import {
  ListTagsForResourceResultSchema,
  TagKeySchema,
  TagResourceResultSchema,
  TagValueSchema,
  UntagResourceResultSchema,
} from '../components'

const t = initTRPC.create()

export const tagsRouter = t.router({
  getTagsResourceArn: t.procedure
    .input(
      v.object({
        resourceArn: v.pipe(
          v.string(),
          v.regex(/^arn:aws:honeycode:.+:[0-9]{12}:.+:.+$/),
          v.minCodePoints(1),
          v.maxCodePoints(256),
        ),
      }),
    )
    .output(ListTagsForResourceResultSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTagsResourceArn: t.procedure
    .input(
      v.object({
        resourceArn: v.pipe(
          v.string(),
          v.regex(/^arn:aws:honeycode:.+:[0-9]{12}:.+:.+$/),
          v.minCodePoints(1),
          v.maxCodePoints(256),
        ),
        tags: v.pipe(
          v.record(v.string(), TagValueSchema),
          v.description('A string to string map representing tags'),
        ),
      }),
    )
    .output(TagResourceResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteTagsResourceArnTagKeys: t.procedure
    .input(
      v.object({
        resourceArn: v.pipe(
          v.string(),
          v.regex(/^arn:aws:honeycode:.+:[0-9]{12}:.+:.+$/),
          v.minCodePoints(1),
          v.maxCodePoints(256),
        ),
        tagKeys: v.pipe(
          v.pipe(v.array(TagKeySchema), v.maxLength(100)),
          v.description('A list of tag keys'),
        ),
      }),
    )
    .output(UntagResourceResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
