import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { TagKeySchema, UntagResourceResponseSchema } from '../components'

const t = initTRPC.create()

export const untagRouter = t.router({
  postUntag: t.procedure
    .input(
      z.object({
        resourceArn: z.string().meta({ description: 'The ARN of the resource.' }),
        tagKeys: z
          .array(TagKeySchema)
          .meta({ description: 'A list of the keys of the tags to be removed from the resource.' }),
      }),
    )
    .output(UntagResourceResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
