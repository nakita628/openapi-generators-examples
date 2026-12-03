import { oc } from '@orpc/contract'
import * as z from 'zod'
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
      z.object({
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(1000),
          )
          .default(100)
          .exactOptional(),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0),
          )
          .default(0)
          .exactOptional(),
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
    .input(z.object({ id: z.string() }))
    .output(ResponseOkDesignerTemplateSchema),
  putDesignerTemplatesId: oc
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
    .output(ResponseOkDesignerTemplateSchema),
  deleteDesignerTemplatesId: oc
    .route({
      method: 'DELETE',
      path: '/designer/templates/{id}',
      summary: 'Delete',
      successDescription: 'Successful Response',
    })
    .input(z.object({ id: z.string() }))
    .output(ResponseOkNoneTypeSchema),
  postDesignerTemplatesIdGenerate: oc
    .route({
      method: 'POST',
      path: '/designer/templates/{id}/generate',
      summary: 'Generate Pdf',
      successDescription: 'Successful Response',
    })
    .input(z.object({ id: z.string(), data: z.object({}) }))
    .output(z.any()),
  getTemplates: oc
    .route({
      method: 'GET',
      path: '/templates',
      tags: ['Templates'],
      summary: 'List ',
      successDescription: 'Successful Response',
    })
    .input(
      z.object({
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(1000),
          )
          .default(100)
          .exactOptional(),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0),
          )
          .default(0)
          .exactOptional(),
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
    .input(z.object({ id: z.string() }))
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
      z.object({
        id: z.string(),
        fields: z.array(
          z.xor([
            z.intersection(DateFieldSchema, z.object({ type: z.literal('date') })),
            z.intersection(TextFieldSchema, z.object({ type: z.literal('text') })),
            z.intersection(ImageFieldSchema, z.object({ type: z.literal('image') })),
            z.intersection(CheckBoxFieldSchema, z.object({ type: z.literal('check') })),
          ]),
        ),
        name: z.string().exactOptional(),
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
    .input(z.object({ id: z.string() }))
    .output(ResponseOkNoneTypeSchema),
  getTemplatesIdFile: oc
    .route({
      method: 'GET',
      path: '/templates/{id}/file',
      tags: ['Templates'],
      summary: 'Get File',
      successDescription: 'Successful Response',
    })
    .input(z.object({ id: z.string() }))
    .output(ResponseOkHttpUrlSchema),
  postTemplatesIdFill: oc
    .route({
      method: 'POST',
      path: '/templates/{id}/fill',
      tags: ['Templates'],
      summary: 'Fill',
      successDescription: 'Successful Response',
    })
    .input(z.object({ id: z.string(), data: z.object({}).default({}).exactOptional() }))
    .output(z.any()),
}
