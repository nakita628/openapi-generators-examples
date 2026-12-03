import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { CommentSchema, PolicySchema } from '../components'

const t = initTRPC.create()

export const commentsResolveRouter = t.router({
  postCommentsResolve: t.procedure
    .input(z.object({ id: z.uuid().meta({ description: 'Unique identifier for the comment.' }) }))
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
