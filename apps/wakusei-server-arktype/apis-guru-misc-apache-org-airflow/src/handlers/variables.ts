import { os } from '@orpc/server'
import { type } from 'arktype'
import { VariableCollectionSchema, VariableSchema } from '../components'

export const getVariables = os
  .route({
    method: 'GET',
    path: '/variables',
    tags: ['Variable'],
    summary: 'List variables',
    description: 'The collection does not contain data. To get data, you must get a single entity.',
    successDescription: 'Success.',
  })
  .input(
    type({
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'offset?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0'),
      'order_by?': type('string'),
    }),
  )
  .output(VariableCollectionSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postVariables = os
  .route({
    method: 'POST',
    path: '/variables',
    tags: ['Variable'],
    summary: 'Create a variable',
    successDescription: 'Success.',
  })
  .input(VariableSchema)
  .output(VariableSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getVariablesVariableKey = os
  .route({
    method: 'GET',
    path: '/variables/{variable_key}',
    tags: ['Variable'],
    summary: 'Get a variable',
    description: 'Get a variable by key.',
    successDescription: 'Success.',
  })
  .input(type({ variable_key: type('string') }))
  .output(VariableSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteVariablesVariableKey = os
  .route({
    method: 'DELETE',
    path: '/variables/{variable_key}',
    tags: ['Variable'],
    summary: 'Delete a variable',
    successStatus: 204,
    successDescription: 'Success.',
  })
  .input(type({ variable_key: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchVariablesVariableKey = os
  .route({
    method: 'PATCH',
    path: '/variables/{variable_key}',
    tags: ['Variable'],
    summary: 'Update a variable',
    description: 'Update a variable by key.',
    successDescription: 'Success.',
  })
  .input(
    type({
      variable_key: type('string'),
      'update_mask?': type('unknown').pipe(
        (data) => {
          if (typeof data !== 'string') return data
          const text = data
          return text === '' ? [] : text.split(',')
        },
        type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      ),
    }),
  )
  .output(VariableSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
