import { os } from '@orpc/server'
import { type } from 'arktype'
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
    type({
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 1000'),
      'offset?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0'),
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
  .input(type({ id: type('string') }))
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
    type({
      id: type('string'),
      components: type(type({})).array(),
      css: type('string'),
      'footer_html?': type('string'),
      format: FormatSchema,
      'header_html?': type('string'),
      name: type('string'),
      orientation: OrientationSchema,
      preview_payload: type({}),
      template_html: type('string'),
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
  .input(type({ id: type('string') }))
  .output(ResponseOkNoneTypeSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postDesignerTemplatesIdGenerate = os
  .route({
    method: 'POST',
    path: '/designer/templates/{id}/generate',
    summary: 'Generate Pdf',
    successDescription: 'Successful Response',
  })
  .input(type({ id: type('string'), data: type({}) }))
  .output(type('unknown'))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
