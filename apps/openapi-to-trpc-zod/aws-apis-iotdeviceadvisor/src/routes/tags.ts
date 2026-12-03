import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  ListTagsForResourceResponseSchema,
  String128Schema,
  String256Schema,
  TagResourceResponseSchema,
  UntagResourceResponseSchema,
} from '../components'

const t = initTRPC.create()

export const tagsRouter = t.router({
  getTagsResourceArn: t.procedure
    .input(z.object({ resourceArn: z.string().min(20).max(2048) }))
    .output(ListTagsForResourceResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTagsResourceArn: t.procedure
    .input(
      z.object({
        resourceArn: z.string().min(20).max(2048),
        tags: z
          .record(z.string(), String256Schema)
          .meta({ description: 'The tags to be attached to the IoT Device Advisor resource.' }),
      }),
    )
    .output(TagResourceResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteTagsResourceArnTagKeys: t.procedure
    .input(
      z.object({
        resourceArn: z.string().min(20).max(2048),
        tagKeys: z.array(String128Schema).min(0).max(50),
      }),
    )
    .output(UntagResourceResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
