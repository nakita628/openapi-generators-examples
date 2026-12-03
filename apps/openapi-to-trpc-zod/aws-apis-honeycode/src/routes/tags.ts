import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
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
      z.object({
        resourceArn: z
          .string()
          .regex(/^arn:aws:honeycode:.+:[0-9]{12}:.+:.+$/)
          .min(1)
          .max(256),
      }),
    )
    .output(ListTagsForResourceResultSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTagsResourceArn: t.procedure
    .input(
      z.object({
        resourceArn: z
          .string()
          .regex(/^arn:aws:honeycode:.+:[0-9]{12}:.+:.+$/)
          .min(1)
          .max(256),
        tags: z
          .record(z.string(), TagValueSchema)
          .meta({ description: 'A string to string map representing tags' }),
      }),
    )
    .output(TagResourceResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteTagsResourceArnTagKeys: t.procedure
    .input(
      z.object({
        resourceArn: z
          .string()
          .regex(/^arn:aws:honeycode:.+:[0-9]{12}:.+:.+$/)
          .min(1)
          .max(256),
        tagKeys: z.array(TagKeySchema).max(100).meta({ description: 'A list of tag keys' }),
      }),
    )
    .output(UntagResourceResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
