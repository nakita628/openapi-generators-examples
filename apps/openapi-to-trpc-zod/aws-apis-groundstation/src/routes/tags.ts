import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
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
      z.object({
        resourceArn: z
          .string()
          .regex(/^(arn:aws:)[\s\S]{0,1024}$/)
          .min(5)
          .max(1024),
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
          .regex(/^(arn:aws:)[\s\S]{0,1024}$/)
          .min(5)
          .max(1024),
        tags: z
          .record(z.string(), StringSchema)
          .meta({ description: 'Tags assigned to a resource.' }),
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
          .regex(/^(arn:aws:)[\s\S]{0,1024}$/)
          .min(5)
          .max(1024),
        tagKeys: z.array(UnboundedStringSchema).min(0).max(500),
      }),
    )
    .output(UntagResourceResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
