import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { FileActionEntitySchema, FileEntitySchema, FileUploadPartEntitySchema } from '../components'

const t = initTRPC.create()

export const fileActionsRouter = t.router({
  postFileActionsBeginUploadPath: t.procedure
    .input(v.object({ path: v.string() }))
    .output(v.array(FileUploadPartEntitySchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postFileActionsCopyPath: t.procedure
    .input(v.object({ path: v.string() }))
    .output(FileActionEntitySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getFileActionsMetadataPath: t.procedure
    .input(
      v.object({
        path: v.string(),
        preview_size: v.optional(v.string()),
        with_previews: v.optional(v.boolean()),
        with_priority_color: v.optional(v.boolean()),
      }),
    )
    .output(FileEntitySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postFileActionsMovePath: t.procedure
    .input(v.object({ path: v.string() }))
    .output(FileActionEntitySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
