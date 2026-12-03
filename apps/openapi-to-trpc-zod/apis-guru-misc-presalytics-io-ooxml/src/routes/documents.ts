import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { ChildObjectsSchema, DocumentSchema, DocumentTypeSchema } from '../components'

const t = initTRPC.create()

export const DocumentsRouter = t.router({
  postDocuments: t.procedure.output(z.array(DocumentSchema)).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getDocumentsChildObjectsId: t.procedure
    .input(z.object({ id: z.uuid().meta({ description: '' }) }))
    .output(z.array(ChildObjectsSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDocumentsCloneId: t.procedure
    .input(
      z.object({
        id: z.uuid().meta({ description: 'the Source document Id' }),
        storyId: z.uuid().exactOptional(),
      }),
    )
    .output(DocumentSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDocumentsDocumentType: t.procedure.output(z.array(DocumentTypeSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getDocumentsDocumentTypeTypeIdTypeId: t.procedure
    .input(z.object({ type_id: z.int32() }))
    .output(DocumentTypeSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDocumentsDocumentTypeId: t.procedure
    .input(z.object({ id: z.uuid().meta({ description: '' }) }))
    .output(DocumentTypeSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDocumentsDownloadId: t.procedure
    .input(z.object({ id: z.uuid(), orginal: z.boolean().default(false).exactOptional() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDocumentsId: t.procedure
    .input(z.object({ id: z.uuid().meta({ description: '' }) }))
    .output(DocumentSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteDocumentsId: t.procedure
    .input(z.object({ id: z.uuid().meta({ description: '' }) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
