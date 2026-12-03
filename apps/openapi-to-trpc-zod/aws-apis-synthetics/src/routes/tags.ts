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
          .regex(
            /arn:(aws[a-zA-Z-]*)?:synthetics:[a-z]{2}((-gov)|(-iso(b?)))?-[a-z]+-\d{1}:\d{12}:(canary|group):[0-9a-z_\-]+/,
          )
          .min(1)
          .max(2048),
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
          .regex(
            /arn:(aws[a-zA-Z-]*)?:synthetics:[a-z]{2}((-gov)|(-iso(b?)))?-[a-z]+-\d{1}:\d{12}:(canary|group):[0-9a-z_\-]+/,
          )
          .min(1)
          .max(2048),
        Tags: z
          .record(z.string(), TagValueSchema)
          .meta({ description: 'The list of key-value pairs to associate with the resource.' }),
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
          .regex(
            /arn:(aws[a-zA-Z-]*)?:synthetics:[a-z]{2}((-gov)|(-iso(b?)))?-[a-z]+-\d{1}:\d{12}:(canary|group):[0-9a-z_\-]+/,
          )
          .min(1)
          .max(2048),
        tagKeys: z.array(TagKeySchema).min(1).max(50),
      }),
    )
    .output(UntagResourceResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
