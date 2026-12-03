import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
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
      z.object({
        resourceArn: z
          .string()
          .regex(/^arn:.+:.+:.+:.+:.+/)
          .min(1)
          .max(1011),
      }),
    )
    .output(ListTagsForResourceResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTagsResourceArn: t.procedure
    .input(
      z.object({
        resourceArn: z
          .string()
          .regex(/^arn:.+:.+:.+:.+:.+/)
          .min(1)
          .max(1011),
        Tags: z
          .record(z.string(), TagValueSchema)
          .meta({
            description:
              'The tags to assign to the specified resource. Tag values can be empty, for example, <code>"MyTagKey" : ""</code>. You can specify multiple key-value pairs in a single request, with an overall maximum of 50 tags added to each resource.',
          }),
      }),
    )
    .output(TagResourceResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteTagsResourceArnTagKeys: t.procedure
    .input(
      z.object({
        resourceArn: z
          .string()
          .regex(/^arn:.+:.+:.+:.+:.+/)
          .min(1)
          .max(1011),
        tagKeys: z.array(TagKeySchema).min(0).max(200),
      }),
    )
    .output(UntagResourceResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
