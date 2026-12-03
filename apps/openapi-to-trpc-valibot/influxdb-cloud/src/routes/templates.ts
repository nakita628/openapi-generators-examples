import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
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
    .input(TemplateApplySchema)
    .output(TemplateSummarySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTemplatesExport: t.procedure
    .input(v.union([TemplateExportByIDSchema, TemplateExportByNameSchema]))
    .output(TemplateSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
