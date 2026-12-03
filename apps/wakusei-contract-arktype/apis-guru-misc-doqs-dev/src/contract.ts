import { oc } from '@orpc/contract'
import { type } from 'arktype'
import {
  CheckBoxFieldSchema,
  CreateOrUpdateTemplateRequestSchema,
  DateFieldSchema,
  FormatSchema,
  ImageFieldSchema,
  OrientationSchema,
  PreviewModelSchema,
  ResponseOkDesignerTemplateSchema,
  ResponseOkHttpUrlSchema,
  ResponseOkListAppsApiRoutesTemplatesTemplateSchema,
  ResponseOkListFillrEntitiesDesignerTemplateDesignerTemplateSchema,
  ResponseOkNoneTypeSchema,
  ResponseOkPreviewResponseSchema,
  ResponseOkTemplateSchema,
  TextFieldSchema,
} from './components'

export const contract = {
  getDesignerTemplates: oc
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
    .output(ResponseOkListFillrEntitiesDesignerTemplateDesignerTemplateSchema),
  postDesignerTemplates: oc
    .route({
      method: 'POST',
      path: '/designer/templates/',
      summary: 'Create Template',
      successStatus: 201,
      successDescription: 'Successful Response',
    })
    .input(CreateOrUpdateTemplateRequestSchema)
    .output(ResponseOkDesignerTemplateSchema),
  postDesignerTemplatesPreview: oc
    .route({
      method: 'POST',
      path: '/designer/templates/preview',
      summary: 'Preview',
      successDescription: 'Successful Response',
    })
    .input(PreviewModelSchema)
    .output(ResponseOkPreviewResponseSchema),
  getDesignerTemplatesId: oc
    .route({
      method: 'GET',
      path: '/designer/templates/{id}',
      summary: 'List Templates',
      successDescription: 'Successful Response',
    })
    .input(type({ id: type('string') }))
    .output(ResponseOkDesignerTemplateSchema),
  putDesignerTemplatesId: oc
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
    .output(ResponseOkDesignerTemplateSchema),
  deleteDesignerTemplatesId: oc
    .route({
      method: 'DELETE',
      path: '/designer/templates/{id}',
      summary: 'Delete',
      successDescription: 'Successful Response',
    })
    .input(type({ id: type('string') }))
    .output(ResponseOkNoneTypeSchema),
  postDesignerTemplatesIdGenerate: oc
    .route({
      method: 'POST',
      path: '/designer/templates/{id}/generate',
      summary: 'Generate Pdf',
      successDescription: 'Successful Response',
    })
    .input(type({ id: type('string'), data: type({}) }))
    .output(type('unknown')),
  getTemplates: oc
    .route({
      method: 'GET',
      path: '/templates',
      tags: ['Templates'],
      summary: 'List ',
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
    .output(ResponseOkListAppsApiRoutesTemplatesTemplateSchema),
  postTemplates: oc
    .route({
      method: 'POST',
      path: '/templates',
      tags: ['Templates'],
      summary: 'Create',
      successStatus: 201,
      successDescription: 'Successful Response',
    })
    .output(ResponseOkTemplateSchema),
  getTemplatesId: oc
    .route({
      method: 'GET',
      path: '/templates/{id}',
      tags: ['Templates'],
      summary: 'Get Template',
      successDescription: 'Successful Response',
    })
    .input(type({ id: type('string') }))
    .output(ResponseOkTemplateSchema),
  putTemplatesId: oc
    .route({
      method: 'PUT',
      path: '/templates/{id}',
      tags: ['Templates'],
      summary: 'Update',
      successDescription: 'Successful Response',
    })
    .input(
      type({
        id: type('string'),
        fields: type(
          type(
            type(
              type(type(DateFieldSchema).and({ type: "'date'" })).or(
                type(TextFieldSchema).and({ type: "'text'" }),
              ),
            ).or(type(ImageFieldSchema).and({ type: "'image'" })),
          ).or(type(CheckBoxFieldSchema).and({ type: "'check'" })),
        ).array(),
        'name?': type('string'),
      }),
    )
    .output(ResponseOkTemplateSchema),
  deleteTemplatesId: oc
    .route({
      method: 'DELETE',
      path: '/templates/{id}',
      tags: ['Templates'],
      summary: 'Delete ',
      successDescription: 'Successful Response',
    })
    .input(type({ id: type('string') }))
    .output(ResponseOkNoneTypeSchema),
  getTemplatesIdFile: oc
    .route({
      method: 'GET',
      path: '/templates/{id}/file',
      tags: ['Templates'],
      summary: 'Get File',
      successDescription: 'Successful Response',
    })
    .input(type({ id: type('string') }))
    .output(ResponseOkHttpUrlSchema),
  postTemplatesIdFill: oc
    .route({
      method: 'POST',
      path: '/templates/{id}/fill',
      tags: ['Templates'],
      summary: 'Fill',
      successDescription: 'Successful Response',
    })
    .input(type({ id: type('string'), 'data?': type({}) }))
    .output(type('unknown')),
}
