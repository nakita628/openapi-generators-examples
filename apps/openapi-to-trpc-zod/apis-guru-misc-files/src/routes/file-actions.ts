import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { FileActionEntitySchema, FileEntitySchema, FileUploadPartEntitySchema } from '../components'

const t = initTRPC.create()

export const fileActionsRouter = t.router({
  postFileActionsBeginUploadPath: t.procedure
    .input(z.object({ path: z.string() }))
    .output(z.array(FileUploadPartEntitySchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postFileActionsCopyPath: t.procedure
    .input(z.object({ path: z.string() }))
    .output(FileActionEntitySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getFileActionsMetadataPath: t.procedure
    .input(
      z.object({
        path: z.string(),
        preview_size: z.string().exactOptional(),
        with_previews: z.boolean().exactOptional(),
        with_priority_color: z.boolean().exactOptional(),
      }),
    )
    .output(FileEntitySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postFileActionsMovePath: t.procedure
    .input(z.object({ path: z.string() }))
    .output(FileActionEntitySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
