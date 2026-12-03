import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  ListTagsForResourceResponseSchema,
  TagResourceResponseSchema,
  TagSchema,
} from '../components'

const t = initTRPC.create()

export const tagsResourceArnRouter = t.router({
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
          .array(TagSchema)
          .min(1)
          .max(50)
          .meta({ description: 'The new or modified tags for the resource.' }),
      }),
    )
    .output(TagResourceResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
