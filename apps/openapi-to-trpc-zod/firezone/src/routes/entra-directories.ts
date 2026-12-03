import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { EntraDirectoryListResponseSchema, EntraDirectoryResponseSchema } from '../components'

const t = initTRPC.create()

export const entraDirectoriesRouter = t.router({
  getEntraDirectories: t.procedure
    .input(
      z.object({
        limit: z.int().min(1).max(100).exactOptional(),
        page_cursor: z.string().exactOptional(),
        name: z.string().exactOptional(),
      }),
    )
    .output(EntraDirectoryListResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEntraDirectoriesId: t.procedure
    .input(z.object({ id: z.string() }))
    .output(EntraDirectoryResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
