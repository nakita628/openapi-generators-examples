import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { TagKeySchema, UntagResourceResponseSchema } from '../components'

const t = initTRPC.create()

export const UntagResourceRouter = t.router({
  postUntagResource: t.procedure
    .input(
      z.object({
        ResourceARN: z
          .string()
          .min(1)
          .max(1011)
          .meta({
            description: 'The Amazon Resource Number (ARN) of an X-Ray group or sampling rule.',
          }),
        TagKeys: z
          .array(TagKeySchema)
          .min(0)
          .max(200)
          .meta({
            description:
              'Keys for one or more tags that you want to remove from an X-Ray group or sampling rule.',
          }),
      }),
    )
    .output(UntagResourceResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
