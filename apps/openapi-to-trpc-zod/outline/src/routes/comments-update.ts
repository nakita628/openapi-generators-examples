import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { CommentSchema, PolicySchema } from '../components'

const t = initTRPC.create()

export const commentsUpdateRouter = t.router({
  postCommentsUpdate: t.procedure
    .input(
      z.object({
        id: z.uuid(),
        data: z.object({}).meta({ description: 'The body of the comment.' }).exactOptional(),
        text: z
          .string()
          .max(10000)
          .meta({ description: 'The body of the comment in markdown.', examples: ['Sounds great'] })
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        data: CommentSchema.exactOptional(),
        policies: z.array(PolicySchema).exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
