import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { GoogleDirectoryListResponseSchema, GoogleDirectoryResponseSchema } from '../components'

const t = initTRPC.create()

export const googleDirectoriesRouter = t.router({
  getGoogleDirectories: t.procedure
    .input(
      z.object({
        limit: z.int().min(1).max(100).exactOptional(),
        page_cursor: z.string().exactOptional(),
        name: z.string().exactOptional(),
      }),
    )
    .output(GoogleDirectoryListResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getGoogleDirectoriesId: t.procedure
    .input(z.object({ id: z.string() }))
    .output(GoogleDirectoryResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
