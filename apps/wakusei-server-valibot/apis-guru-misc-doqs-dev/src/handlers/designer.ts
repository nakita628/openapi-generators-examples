import { os } from '@orpc/server'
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

export const getDesignerTemplates = os
  .route({
    method: 'GET',
    path: '/designer/templates/',
    summary: 'List Templates',
    successDescription: 'Successful Response',
  })
  .input(
    v.object({
      limit: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 1000 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(1000),
            ),
            '100',
          ),
          v.metadata({ default: 100 }),
        ),
      ),
      offset: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 0 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(0),
            ),
            '0',
          ),
          v.metadata({ default: 0 }),
        ),
      ),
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
  .input(v.object({ id: v.string() }))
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteDesignerTemplatesId = os
  .route({
    method: 'DELETE',
    path: '/designer/templates/{id}',
    summary: 'Delete',
    successDescription: 'Successful Response',
  })
  .input(v.object({ id: v.string() }))
  .output(ResponseOkNoneTypeSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postDesignerTemplatesIdGenerate = os
  .route({
    method: 'POST',
    path: '/designer/templates/{id}/generate',
    summary: 'Generate Pdf',
    successDescription: 'Successful Response',
  })
  .input(v.object({ id: v.string(), data: v.object({}) }))
  .output(v.any())
  .handler(async ({ input }) => { throw new Error('Not implemented') })
