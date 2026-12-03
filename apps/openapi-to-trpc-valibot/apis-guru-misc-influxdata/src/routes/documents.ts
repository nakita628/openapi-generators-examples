import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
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
    .input(v.partial(v.object({ org: v.string(), orgID: v.string() })))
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
    .input(v.object({ templateID: v.string() }))
    .output(DocumentSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putDocumentsTemplatesTemplateID: t.procedure
    .input(
      v.object({
        templateID: v.string(),
        content: v.optional(v.object({})),
        meta: v.optional(DocumentMetaSchema),
      }),
    )
    .output(DocumentSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteDocumentsTemplatesTemplateID: t.procedure
    .input(v.object({ templateID: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDocumentsTemplatesTemplateIDLabels: t.procedure
    .input(v.object({ templateID: v.string() }))
    .output(LabelsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDocumentsTemplatesTemplateIDLabels: t.procedure
    .input(v.object({ templateID: v.string(), labelID: v.optional(v.string()) }))
    .output(LabelResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteDocumentsTemplatesTemplateIDLabelsLabelID: t.procedure
    .input(v.object({ templateID: v.string(), labelID: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
