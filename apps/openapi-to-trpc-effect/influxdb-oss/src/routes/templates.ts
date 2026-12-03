import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  TemplateApplySchema,
  TemplateExportByIDSchema,
  TemplateExportByNameSchema,
  TemplateSchema,
  TemplateSummarySchema,
} from '../components'

const t = initTRPC.create()

export const templatesRouter = t.router({
  postTemplatesApply: t.procedure
    .input(Schema.toStandardSchemaV1(TemplateApplySchema))
    .output(Schema.toStandardSchemaV1(TemplateSummarySchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTemplatesExport: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Union([TemplateExportByIDSchema, TemplateExportByNameSchema]),
      ),
    )
    .output(Schema.toStandardSchemaV1(TemplateSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
