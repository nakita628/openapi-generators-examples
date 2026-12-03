import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  DocumentUploadPathSchema,
  DocumentUploadStatusGuidListSchema,
  DocumentUploadStatusReportSchema,
  DocumentUploadStatusSchema,
} from '../components'

const t = initTRPC.create()

export const uploadsRouter = t.router({
  postUploads: t.procedure.output(z.object({ data: DocumentUploadPathSchema })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postUploadsReport: t.procedure
    .input(DocumentUploadStatusGuidListSchema)
    .output(z.object({ data: DocumentUploadStatusReportSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUploadsValidateDocument: t.procedure
    .output(
      z.object({
        data: z
          .object({
            attributes: z
              .object({
                status: z
                  .string()
                  .meta({ examples: ['valid'] })
                  .exactOptional(),
              })
              .exactOptional(),
            type: z
              .string()
              .meta({ description: 'schema type', examples: ['documentValidation'] })
              .exactOptional(),
          })
          .exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUploadsId: t.procedure
    .input(z.object({ id: z.uuid() }))
    .output(z.object({ data: DocumentUploadStatusSchema }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUploadsIdDownload: t.procedure.input(z.object({ id: z.uuid() })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
