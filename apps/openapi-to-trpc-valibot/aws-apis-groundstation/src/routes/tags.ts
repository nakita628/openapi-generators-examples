import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import {
  ListTagsForResourceResponseSchema,
  StringSchema,
  TagResourceResponseSchema,
  UnboundedStringSchema,
  UntagResourceResponseSchema,
} from '../components'

const t = initTRPC.create()

export const tagsRouter = t.router({
  getTagsResourceArn: t.procedure
    .input(
      v.object({
        resourceArn: v.pipe(
          v.string(),
          v.regex(/^(arn:aws:)[\s\S]{0,1024}$/),
          v.minCodePoints(5),
          v.maxCodePoints(1024),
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
          v.regex(/^(arn:aws:)[\s\S]{0,1024}$/),
          v.minCodePoints(5),
          v.maxCodePoints(1024),
        ),
        tags: v.pipe(
          v.record(v.string(), StringSchema),
          v.description('Tags assigned to a resource.'),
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
          v.regex(/^(arn:aws:)[\s\S]{0,1024}$/),
          v.minCodePoints(5),
          v.maxCodePoints(1024),
        ),
        tagKeys: v.pipe(v.array(UnboundedStringSchema), v.minLength(0), v.maxLength(500)),
      }),
    )
    .output(UntagResourceResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
