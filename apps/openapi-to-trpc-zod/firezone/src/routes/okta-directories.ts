import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { OktaDirectoryListResponseSchema, OktaDirectoryResponseSchema } from '../components'

const t = initTRPC.create()

export const oktaDirectoriesRouter = t.router({
  getOktaDirectoriesId: t.procedure
    .input(z.object({ id: z.string() }))
    .output(OktaDirectoryResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOktaDirectories: t.procedure
    .input(
      z.object({
        limit: z.int().min(1).max(100).exactOptional(),
        page_cursor: z.string().exactOptional(),
        name: z.string().exactOptional(),
      }),
    )
    .output(OktaDirectoryListResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
