import { os } from '@orpc/server'
import * as z from 'zod'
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
    z.object({
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .default(100)
        .exactOptional(),
      offset: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(0),
        )
        .exactOptional(),
      order_by: z.string().exactOptional(),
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
  .input(z.object({ variable_key: z.string() }))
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
  .input(z.object({ variable_key: z.string() }))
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
    z.object({
      variable_key: z.string(),
      update_mask: z
        .preprocess(
          (val) => {
            if (typeof val !== 'string') return val
            const text = val
            return text === '' ? [] : text.split(',')
          },
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          ),
        )
        .exactOptional(),
    }),
  )
  .output(VariableSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
