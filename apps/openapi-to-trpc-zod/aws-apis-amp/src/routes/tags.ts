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
    .input(z.object({ resourceArn: z.string() }))
    .output(ListTagsForResourceResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTagsResourceArn: t.procedure
    .input(
      z.object({
        resourceArn: z.string(),
        tags: z
          .record(z.string(), TagValueSchema)
          .meta({ description: 'The list of tags assigned to the resource.' }),
      }),
    )
    .output(TagResourceResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteTagsResourceArnTagKeys: t.procedure
    .input(z.object({ resourceArn: z.string(), tagKeys: z.array(TagKeySchema) }))
    .output(UntagResourceResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
