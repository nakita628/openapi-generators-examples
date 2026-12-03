import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const apiRouter = t.router({
  getApiV1Scans: t.procedure
    .input(z.object({ name: z.string().exactOptional(), per_page: z.string().exactOptional() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1ScansId: t.procedure.input(z.object({ id: z.string() })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiV1ScansIdFilesFileId: t.procedure
    .input(z.object({ id: z.string(), file_id: z.string(), per_page: z.string().exactOptional() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
