import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import {
  CreateOrUpdateTemplateRequestSchema,
  FormatSchema,
  OrientationSchema,
  PreviewModelSchema,
  ResponseOkDesignerTemplateSchema,
  ResponseOkListFillrEntitiesDesignerTemplateDesignerTemplateSchema,
  ResponseOkNoneTypeSchema,
  ResponseOkPreviewResponseSchema,
} from '../components'

const t = initTRPC.create()

export const designerRouter = t.router({
  getDesignerTemplates: t.procedure
    .input(
      v.object({
        limit: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(1000)), 100),
        offset: v.optional(v.pipe(v.number(), v.integer(), v.minValue(0)), 0),
      }),
    )
    .output(ResponseOkListFillrEntitiesDesignerTemplateDesignerTemplateSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDesignerTemplates: t.procedure
    .input(CreateOrUpdateTemplateRequestSchema)
    .output(ResponseOkDesignerTemplateSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDesignerTemplatesPreview: t.procedure
    .input(PreviewModelSchema)
    .output(ResponseOkPreviewResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDesignerTemplatesId: t.procedure
    .input(v.object({ id: v.string() }))
    .output(ResponseOkDesignerTemplateSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putDesignerTemplatesId: t.procedure
    .input(
      v.object({
        id: v.string(),
        components: v.array(v.object({})),
        css: v.string(),
        footer_html: v.optional(v.string()),
        format: FormatSchema,
        header_html: v.optional(v.string()),
        name: v.string(),
        orientation: OrientationSchema,
        preview_payload: v.object({}),
        template_html: v.string(),
      }),
    )
    .output(ResponseOkDesignerTemplateSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteDesignerTemplatesId: t.procedure
    .input(v.object({ id: v.string() }))
    .output(ResponseOkNoneTypeSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDesignerTemplatesIdGenerate: t.procedure
    .input(v.object({ id: v.string(), data: v.object({}) }))
    .output(v.any())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
