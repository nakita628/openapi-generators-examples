import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { FileEntitySchema } from '../components'

const t = initTRPC.create()

export const filesRouter = t.router({
  getFilesPath: t.procedure
    .input(
      z.object({
        path: z.string(),
        action: z.string().exactOptional(),
        preview_size: z.string().exactOptional(),
        with_previews: z.boolean().exactOptional(),
        with_priority_color: z.boolean().exactOptional(),
      }),
    )
    .output(FileEntitySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postFilesPath: t.procedure
    .input(z.object({ path: z.string() }))
    .output(FileEntitySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteFilesPath: t.procedure
    .input(z.object({ path: z.string(), recursive: z.boolean().exactOptional() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchFilesPath: t.procedure
    .input(z.object({ path: z.string() }))
    .output(FileEntitySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
