import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { ListTagsForResourceResponseSchema } from '../components'

const t = initTRPC.create()

export const tagsArnRouter = t.router({
  getTagsArn: t.procedure
    .input(
      z.object({
        arn: z
          .string()
          .regex(/^arn[\/\:\-\_\.a-zA-Z0-9]+$/)
          .min(1)
          .max(1024),
      }),
    )
    .output(ListTagsForResourceResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
