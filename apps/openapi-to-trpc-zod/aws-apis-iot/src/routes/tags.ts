import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { TagResourceResponseSchema, TagSchema } from '../components'

const t = initTRPC.create()

export const tagsRouter = t.router({
  postTags: t.procedure
    .input(
      z.object({
        resourceArn: z.string().meta({ description: 'The ARN of the resource.' }),
        tags: z
          .array(TagSchema)
          .meta({ description: 'The new or modified tags for the resource.' }),
      }),
    )
    .output(TagResourceResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
