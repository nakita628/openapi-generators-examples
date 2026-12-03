import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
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
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          org: Schema.optionalKey(Schema.String),
          orgID: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(DocumentsSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDocumentsTemplates: t.procedure
    .input(Schema.toStandardSchemaV1(DocumentCreateSchema))
    .output(Schema.toStandardSchemaV1(DocumentSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDocumentsTemplatesTemplateID: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ templateID: Schema.String })))
    .output(Schema.toStandardSchemaV1(DocumentSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putDocumentsTemplatesTemplateID: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          templateID: Schema.String,
          content: Schema.optionalKey(Schema.Struct({})),
          meta: Schema.optionalKey(DocumentMetaSchema),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(DocumentSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteDocumentsTemplatesTemplateID: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ templateID: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDocumentsTemplatesTemplateIDLabels: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ templateID: Schema.String })))
    .output(Schema.toStandardSchemaV1(LabelsResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDocumentsTemplatesTemplateIDLabels: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ templateID: Schema.String, labelID: Schema.optionalKey(Schema.String) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(LabelResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteDocumentsTemplatesTemplateIDLabelsLabelID: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ templateID: Schema.String, labelID: Schema.String }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
