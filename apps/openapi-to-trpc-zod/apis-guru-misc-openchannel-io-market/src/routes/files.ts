import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const filesRouter = t.router({
  getFiles: t.procedure
    .input(
      z.object({
        query: z.string().exactOptional(),
        sort: z.string().exactOptional(),
        pageNumber: z.int().exactOptional(),
        limit: z.int().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postFiles: t.procedure
    .input(z.object({ isPrivate: z.boolean().exactOptional(), hash: z.string().exactOptional() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getFilesByIdOrUrl: t.procedure.input(z.object({ fileIdOrUrl: z.string() })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getFilesDownload: t.procedure
    .input(z.object({ fileId: z.string(), validSeconds: z.int().exactOptional() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postFilesUrl: t.procedure
    .input(z.object({ url: z.string(), isPrivate: z.boolean().exactOptional() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
