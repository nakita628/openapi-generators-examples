import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { ZipDownloadRequestSchema, ZipDownloadSchema, ZipDownloadStatusSchema } from '../components'

const t = initTRPC.create()

export const zipDownloadsRouter = t.router({
  postZipDownloads: t.procedure
    .input(ZipDownloadRequestSchema)
    .output(ZipDownloadSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getZipDownloadsZipDownloadIdContent: t.procedure
    .input(z.object({ zip_download_id: z.string() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getZipDownloadsZipDownloadIdStatus: t.procedure
    .input(z.object({ zip_download_id: z.string() }))
    .output(ZipDownloadStatusSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
