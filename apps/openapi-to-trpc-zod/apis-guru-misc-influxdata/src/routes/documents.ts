import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  DocumentCreateSchema,
  DocumentMetaSchema,
  DocumentSchema,
  DocumentsSchema,
  LabelResponseSchema,
  LabelsResponseSchema,
} from '../components'

const t = initTRPC.create()

export const documentsRouter = t.router({
  getDocumentsTemplates: t.procedure
    .input(z.object({ org: z.string().exactOptional(), orgID: z.string().exactOptional() }))
    .output(DocumentsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDocumentsTemplates: t.procedure
    .input(DocumentCreateSchema)
    .output(DocumentSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDocumentsTemplatesTemplateID: t.procedure
    .input(z.object({ templateID: z.string() }))
    .output(DocumentSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putDocumentsTemplatesTemplateID: t.procedure
    .input(
      z.object({
        templateID: z.string(),
        content: z.object({}).exactOptional(),
        meta: DocumentMetaSchema.exactOptional(),
      }),
    )
    .output(DocumentSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteDocumentsTemplatesTemplateID: t.procedure
    .input(z.object({ templateID: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDocumentsTemplatesTemplateIDLabels: t.procedure
    .input(z.object({ templateID: z.string() }))
    .output(LabelsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDocumentsTemplatesTemplateIDLabels: t.procedure
    .input(z.object({ templateID: z.string(), labelID: z.string().exactOptional() }))
    .output(LabelResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteDocumentsTemplatesTemplateIDLabelsLabelID: t.procedure
    .input(z.object({ templateID: z.string(), labelID: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
