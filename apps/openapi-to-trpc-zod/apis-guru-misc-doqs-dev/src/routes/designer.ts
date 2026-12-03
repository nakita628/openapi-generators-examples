import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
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
      z.object({
        limit: z.int().min(1).max(1000).default(100).exactOptional(),
        offset: z.int().min(0).default(0).exactOptional(),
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
    .input(z.object({ id: z.string() }))
    .output(ResponseOkDesignerTemplateSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putDesignerTemplatesId: t.procedure
    .input(
      z.object({
        id: z.string(),
        components: z.array(z.object({})),
        css: z.string(),
        footer_html: z.string().exactOptional(),
        format: FormatSchema,
        header_html: z.string().exactOptional(),
        name: z.string(),
        orientation: OrientationSchema,
        preview_payload: z.object({}),
        template_html: z.string(),
      }),
    )
    .output(ResponseOkDesignerTemplateSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteDesignerTemplatesId: t.procedure
    .input(z.object({ id: z.string() }))
    .output(ResponseOkNoneTypeSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDesignerTemplatesIdGenerate: t.procedure
    .input(z.object({ id: z.string(), data: z.object({}) }))
    .output(z.any())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
