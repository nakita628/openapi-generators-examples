import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { FileCommentEntitySchema } from '../components'

const t = initTRPC.create()

export const fileCommentsRouter = t.router({
  postFileComments: t.procedure.output(FileCommentEntitySchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getFileCommentsFilesPath: t.procedure
    .input(
      z.object({
        cursor: z.string().exactOptional(),
        per_page: z.int32().exactOptional(),
        path: z.string(),
      }),
    )
    .output(z.array(FileCommentEntitySchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteFileCommentsId: t.procedure.input(z.object({ id: z.int32() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  patchFileCommentsId: t.procedure
    .input(z.object({ id: z.int32() }))
    .output(FileCommentEntitySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
