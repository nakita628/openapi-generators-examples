import { os } from '@orpc/server'
import { type } from 'arktype'
import {
  IdSchema,
  LabelSchema,
  NameSchema,
  PaginationCountSchema,
  PaginationLengthSchema,
  PaginationPageSchema,
  PaginationPageTotalSchema,
} from '../components'

export const getLabels = os
  .route({
    method: 'GET',
    path: '/labels/',
    tags: ['Labels'],
    summary: 'List labels',
    successDescription: 'Label list',
  })
  .input(
    type({
      'page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'length?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'ordering?': type('string'),
      'search?': type('string'),
    }),
  )
  .output(
    type({
      'count?': PaginationCountSchema,
      'length?': PaginationLengthSchema,
      'page?': PaginationPageSchema,
      'page_total?': PaginationPageTotalSchema,
      'results?': type(LabelSchema).array().describe('label objects.'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postLabels = os
  .route({
    method: 'POST',
    path: '/labels/',
    tags: ['Labels'],
    summary: 'Create label',
    successStatus: 201,
    successDescription: 'Label object',
  })
  .input(LabelSchema)
  .output(LabelSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getLabelsId = os
  .route({
    method: 'GET',
    path: '/labels/{id}/',
    tags: ['Labels'],
    summary: 'Retrieve framework',
    successDescription: 'Label object',
  })
  .input(type({ id: IdSchema }))
  .output(LabelSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putLabelsId = os
  .route({
    method: 'PUT',
    path: '/labels/{id}/',
    tags: ['Labels'],
    summary: 'Update label',
    successDescription: 'Label object',
  })
  .input(type({ id: IdSchema, 'name?': NameSchema }))
  .output(LabelSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteLabelsId = os
  .route({
    method: 'DELETE',
    path: '/labels/{id}/',
    tags: ['Labels'],
    summary: 'Delete label',
    successStatus: 204,
    successDescription: 'Success',
  })
  .input(type({ id: IdSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchLabelsId = os
  .route({
    method: 'PATCH',
    path: '/labels/{id}/',
    tags: ['Labels'],
    summary: 'Partial update',
    successDescription: 'Label object',
  })
  .input(type({ id: IdSchema, 'name?': NameSchema }))
  .output(LabelSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
