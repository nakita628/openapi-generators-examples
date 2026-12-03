import { os } from '@orpc/server'
import * as z from 'zod'
import {
  CheckBoxFieldSchema,
  DateFieldSchema,
  ImageFieldSchema,
  ResponseOkHttpUrlSchema,
  ResponseOkListAppsApiRoutesTemplatesTemplateSchema,
  ResponseOkNoneTypeSchema,
  ResponseOkTemplateSchema,
  TextFieldSchema,
} from '../components'

export const getTemplates = os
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
  .output(ResponseOkListAppsApiRoutesTemplatesTemplateSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postTemplates = os
  .route({
    method: 'POST',
    path: '/templates',
    tags: ['Templates'],
    summary: 'Create',
    successStatus: 201,
    successDescription: 'Successful Response',
  })
  .output(ResponseOkTemplateSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getTemplatesId = os
  .route({
    method: 'GET',
    path: '/templates/{id}',
    tags: ['Templates'],
    summary: 'Get Template',
    successDescription: 'Successful Response',
  })
  .input(z.object({ id: z.string() }))
  .output(ResponseOkTemplateSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putTemplatesId = os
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
  .output(ResponseOkTemplateSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteTemplatesId = os
  .route({
    method: 'DELETE',
    path: '/templates/{id}',
    tags: ['Templates'],
    summary: 'Delete ',
    successDescription: 'Successful Response',
  })
  .input(z.object({ id: z.string() }))
  .output(ResponseOkNoneTypeSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getTemplatesIdFile = os
  .route({
    method: 'GET',
    path: '/templates/{id}/file',
    tags: ['Templates'],
    summary: 'Get File',
    successDescription: 'Successful Response',
  })
  .input(z.object({ id: z.string() }))
  .output(ResponseOkHttpUrlSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postTemplatesIdFill = os
  .route({
    method: 'POST',
    path: '/templates/{id}/fill',
    tags: ['Templates'],
    summary: 'Fill',
    successDescription: 'Successful Response',
  })
  .input(z.object({ id: z.string(), data: z.object({}).default({}).exactOptional() }))
  .output(z.any())
  .handler(async ({ input }) => { throw new Error('Not implemented') })
