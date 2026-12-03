import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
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
    .input(v.object({ zip_download_id: v.string() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getZipDownloadsZipDownloadIdStatus: t.procedure
    .input(v.object({ zip_download_id: v.string() }))
    .output(ZipDownloadStatusSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
