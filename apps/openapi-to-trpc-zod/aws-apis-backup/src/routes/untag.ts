import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { StringSchema } from '../components'

const t = initTRPC.create()

export const untagRouter = t.router({
  postUntagResourceArn: t.procedure
    .input(
      z.object({
        resourceArn: z.string(),
        TagKeyList: z
          .array(StringSchema)
          .meta({
            description:
              'A list of keys to identify which key-value tags to remove from a resource.',
          }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
