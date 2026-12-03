import { os } from '@orpc/server'
import * as v from 'valibot'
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
  .input(v.object({ id: v.string() }))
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
  .input(v.object({ id: v.string() }))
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
  .input(v.object({ id: v.string() }))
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
  .input(v.object({ id: v.string(), data: v.optional(v.optional(v.object({}), {})) }))
  .output(v.any())
  .handler(async ({ input }) => { throw new Error('Not implemented') })
