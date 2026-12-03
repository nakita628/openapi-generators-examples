import { oc } from '@orpc/contract'
import * as v from 'valibot'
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
    .input(v.object({ id: v.string() }))
    .output(ResponseOkDesignerTemplateSchema),
  putDesignerTemplatesId: oc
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
    .output(ResponseOkDesignerTemplateSchema),
  deleteDesignerTemplatesId: oc
    .route({
      method: 'DELETE',
      path: '/designer/templates/{id}',
      summary: 'Delete',
      successDescription: 'Successful Response',
    })
    .input(v.object({ id: v.string() }))
    .output(ResponseOkNoneTypeSchema),
  postDesignerTemplatesIdGenerate: oc
    .route({
      method: 'POST',
      path: '/designer/templates/{id}/generate',
      summary: 'Generate Pdf',
      successDescription: 'Successful Response',
    })
    .input(v.object({ id: v.string(), data: v.object({}) }))
    .output(v.any()),
  getTemplates: oc
    .route({
      method: 'GET',
      path: '/templates',
      tags: ['Templates'],
      summary: 'List ',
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
    .input(v.object({ id: v.string() }))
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
      v.object({
        id: v.string(),
        fields: v.array(
          v.union([
            v.intersect([DateFieldSchema, v.object({ type: v.literal('date') })]),
            v.intersect([TextFieldSchema, v.object({ type: v.literal('text') })]),
            v.intersect([ImageFieldSchema, v.object({ type: v.literal('image') })]),
            v.intersect([CheckBoxFieldSchema, v.object({ type: v.literal('check') })]),
          ]),
        ),
        name: v.optional(v.string()),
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
    .input(v.object({ id: v.string() }))
    .output(ResponseOkNoneTypeSchema),
  getTemplatesIdFile: oc
    .route({
      method: 'GET',
      path: '/templates/{id}/file',
      tags: ['Templates'],
      summary: 'Get File',
      successDescription: 'Successful Response',
    })
    .input(v.object({ id: v.string() }))
    .output(ResponseOkHttpUrlSchema),
  postTemplatesIdFill: oc
    .route({
      method: 'POST',
      path: '/templates/{id}/fill',
      tags: ['Templates'],
      summary: 'Fill',
      successDescription: 'Successful Response',
    })
    .input(v.object({ id: v.string(), data: v.optional(v.optional(v.object({}), {})) }))
    .output(v.any()),
}
