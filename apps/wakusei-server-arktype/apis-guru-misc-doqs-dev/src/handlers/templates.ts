import { os } from '@orpc/server'
import { type } from 'arktype'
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
  .input(type({ id: type('string') }))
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
  .input(type({ id: type('string') }))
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
  .input(type({ id: type('string') }))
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
  .input(type({ id: type('string'), 'data?': type({}) }))
  .output(type('unknown'))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
