import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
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
    .input(z.xor([TemplateExportByIDSchema, TemplateExportByNameSchema]))
    .output(TemplateSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
