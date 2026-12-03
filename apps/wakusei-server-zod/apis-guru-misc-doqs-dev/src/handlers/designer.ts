import { os } from '@orpc/server'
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

export const getDesignerTemplates = os
  .route({
    method: 'GET',
    path: '/designer/templates/',
    summary: 'List Templates',
    successDescription: 'Successful Response',
  })
  .input(
    z.object({
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(1000),
        )
        .default(100)
        .exactOptional(),
      offset: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(0),
        )
        .default(0)
        .exactOptional(),
    }),
  )
  .output(ResponseOkListFillrEntitiesDesignerTemplateDesignerTemplateSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postDesignerTemplates = os
  .route({
    method: 'POST',
    path: '/designer/templates/',
    summary: 'Create Template',
    successStatus: 201,
    successDescription: 'Successful Response',
  })
  .input(CreateOrUpdateTemplateRequestSchema)
  .output(ResponseOkDesignerTemplateSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postDesignerTemplatesPreview = os
  .route({
    method: 'POST',
    path: '/designer/templates/preview',
    summary: 'Preview',
    successDescription: 'Successful Response',
  })
  .input(PreviewModelSchema)
  .output(ResponseOkPreviewResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDesignerTemplatesId = os
  .route({
    method: 'GET',
    path: '/designer/templates/{id}',
    summary: 'List Templates',
    successDescription: 'Successful Response',
  })
  .input(z.object({ id: z.string() }))
  .output(ResponseOkDesignerTemplateSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putDesignerTemplatesId = os
  .route({
    method: 'PUT',
    path: '/designer/templates/{id}',
    summary: 'Update Template',
    successDescription: 'Successful Response',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteDesignerTemplatesId = os
  .route({
    method: 'DELETE',
    path: '/designer/templates/{id}',
    summary: 'Delete',
    successDescription: 'Successful Response',
  })
  .input(z.object({ id: z.string() }))
  .output(ResponseOkNoneTypeSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postDesignerTemplatesIdGenerate = os
  .route({
    method: 'POST',
    path: '/designer/templates/{id}/generate',
    summary: 'Generate Pdf',
    successDescription: 'Successful Response',
  })
  .input(z.object({ id: z.string(), data: z.object({}) }))
  .output(z.any())
  .handler(async ({ input }) => { throw new Error('Not implemented') })
