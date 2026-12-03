import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { FileEntitySchema } from '../components'

const t = initTRPC.create()

export const foldersRouter = t.router({
  getFoldersPath: t.procedure
    .input(
      z.object({
        cursor: z.string().exactOptional(),
        per_page: z.int32().exactOptional(),
        path: z.string(),
        filter: z.string().exactOptional(),
        preview_size: z.string().exactOptional(),
        search: z.string().exactOptional(),
        search_all: z.boolean().exactOptional(),
        with_previews: z.boolean().exactOptional(),
        with_priority_color: z.boolean().exactOptional(),
      }),
    )
    .output(z.array(FileEntitySchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postFoldersPath: t.procedure
    .input(z.object({ path: z.string() }))
    .output(FileEntitySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
