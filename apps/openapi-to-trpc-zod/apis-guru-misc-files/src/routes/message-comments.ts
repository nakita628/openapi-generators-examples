import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { MessageCommentEntitySchema } from '../components'

const t = initTRPC.create()

export const messageCommentsRouter = t.router({
  getMessageComments: t.procedure
    .input(
      z.object({
        user_id: z.int32().exactOptional(),
        cursor: z.string().exactOptional(),
        per_page: z.int32().exactOptional(),
        message_id: z.int32(),
      }),
    )
    .output(z.array(MessageCommentEntitySchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMessageComments: t.procedure.output(MessageCommentEntitySchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getMessageCommentsId: t.procedure
    .input(z.object({ id: z.int32() }))
    .output(MessageCommentEntitySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteMessageCommentsId: t.procedure.input(z.object({ id: z.int32() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  patchMessageCommentsId: t.procedure
    .input(z.object({ id: z.int32() }))
    .output(MessageCommentEntitySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
