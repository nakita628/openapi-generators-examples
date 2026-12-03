import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      limit: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            '100',
          ),
          v.metadata({ default: 100 }),
        ),
      ),
      offset: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 0 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(0),
        ),
      ),
      order_by: v.optional(v.string()),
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
  .input(v.object({ variable_key: v.string() }))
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
  .input(v.object({ variable_key: v.string() }))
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
    v.object({
      variable_key: v.string(),
      update_mask: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
        ),
      ),
    }),
  )
  .output(VariableSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
