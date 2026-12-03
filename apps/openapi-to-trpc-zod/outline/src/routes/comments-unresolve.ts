import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { CommentSchema, PolicySchema } from '../components'

const t = initTRPC.create()

export const commentsUnresolveRouter = t.router({
  postCommentsUnresolve: t.procedure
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
