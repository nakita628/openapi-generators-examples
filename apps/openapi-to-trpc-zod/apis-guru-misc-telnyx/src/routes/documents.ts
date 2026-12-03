import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  CreateDocServiceDocumentRequestSchema,
  DocServiceDocumentSchema,
  PaginationMetaSchema,
} from '../components'

const t = initTRPC.create()

export const documentsRouter = t.router({
  getDocuments: t.procedure
    .input(
      z.object({
        'page[number]': z.int().min(1).default(1).exactOptional(),
        'page[size]': z.int().min(1).max(250).default(20).exactOptional(),
      }),
    )
    .output(
      z.object({
        data: z.array(DocServiceDocumentSchema).exactOptional(),
        meta: PaginationMetaSchema.exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDocuments: t.procedure
    .input(CreateDocServiceDocumentRequestSchema)
    .output(z.object({ data: DocServiceDocumentSchema.exactOptional() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDocumentsId: t.procedure
    .input(z.object({ id: z.uuid() }))
    .output(z.object({ data: DocServiceDocumentSchema.exactOptional() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteDocumentsId: t.procedure
    .input(z.object({ id: z.uuid() }))
    .output(z.object({ data: DocServiceDocumentSchema.exactOptional() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchDocumentsId: t.procedure
    .input(z.object({ id: z.uuid(), body: DocServiceDocumentSchema }))
    .output(z.object({ data: DocServiceDocumentSchema.exactOptional() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDocumentsIdDownload: t.procedure.input(z.object({ id: z.uuid() })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
