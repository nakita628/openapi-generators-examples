import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { FileEntitySchema } from '../components'

const t = initTRPC.create()

export const filesRouter = t.router({
  getFilesPath: t.procedure
    .input(
      v.object({
        path: v.string(),
        action: v.optional(v.string()),
        preview_size: v.optional(v.string()),
        with_previews: v.optional(v.boolean()),
        with_priority_color: v.optional(v.boolean()),
      }),
    )
    .output(FileEntitySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postFilesPath: t.procedure
    .input(v.object({ path: v.string() }))
    .output(FileEntitySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteFilesPath: t.procedure
    .input(v.object({ path: v.string(), recursive: v.optional(v.boolean()) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchFilesPath: t.procedure
    .input(v.object({ path: v.string() }))
    .output(FileEntitySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
