import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  BlobSchema,
  IdReadOnlySchema,
  ResponseDefaultResourceSchema,
  ResponseEnvelopeSchema,
  TimeCreatedSchema,
  TimeUpdatedSchema,
} from '../components'

const t = initTRPC.create()

export const blobsRouter = t.router({
  getBlobs: t.procedure
    .input(
      z.object({
        after: z.iso.datetime({ offset: true }).exactOptional(),
        after_id: z.string().exactOptional(),
        before: z.string().exactOptional(),
        before_id: z.string().exactOptional(),
        from: z.string().exactOptional(),
        from_id: z.string().exactOptional(),
        id_only: z.boolean().default(false).exactOptional(),
        limit: z.int().default(100).exactOptional(),
        populate: z.string().exactOptional(),
        results_only: z.boolean().default(false).exactOptional(),
        select: z.string().exactOptional(),
        sort: z.string().default('-id').exactOptional(),
        until: z.string().exactOptional(),
        until_id: z.string().exactOptional(),
        timeout_s: z.number().exactOptional(),
        id: IdReadOnlySchema.exactOptional(),
        time_created: TimeCreatedSchema.exactOptional(),
        time_updated: TimeUpdatedSchema.exactOptional(),
        hash: z.string().exactOptional(),
        blob_key: z.string().exactOptional(),
        content_type: z.string().exactOptional(),
        filename: z.string().exactOptional(),
        time_last_accessed: z.string().exactOptional(),
      }),
    )
    .output(
      z.intersection(
        ResponseEnvelopeSchema,
        z.object({ results: z.array(BlobSchema).exactOptional() }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postBlobs: t.procedure
    .input(BlobSchema)
    .output(ResponseDefaultResourceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBlobsId: t.procedure
    .input(z.object({ id: z.string() }))
    .output(BlobSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteBlobsId: t.procedure
    .input(z.object({ id: z.string() }))
    .output(ResponseDefaultResourceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBlobsIdDownloadFilename: t.procedure
    .input(z.object({ id: z.string(), filename: z.string() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postBlobsIdUpload: t.procedure.input(z.object({ id: z.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
