import { os } from '@orpc/server'
import { type } from 'arktype'
import {
  CreateFunctionRequestSchema,
  FunctionInfoSchema,
  ListFunctionsResponseSchema,
} from '../components'

export const getFunctions = os
  .route({
    method: 'GET',
    path: '/functions',
    tags: ['Functions'],
    summary: 'List functions',
    description:
      'List functions within the specified parent catalog and schema.\nThere is no guarantee of a specific ordering of the elements in the array.\n',
    successDescription: 'The function list was successfully retrieved.',
  })
  .input(
    type({
      catalog_name: type('string'),
      schema_name: type('string'),
      'max_results?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to(
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer <= 1000',
        ),
      'page_token?': type('string'),
      'include_browse?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    }),
  )
  .output(ListFunctionsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postFunctions = os
  .route({
    method: 'POST',
    path: '/functions',
    tags: ['Functions'],
    summary:
      'Create a function.\nWARNING: This API is experimental and will change in future versions.\n',
    description:
      'Creates a new function instance.\nWARNING: This API is experimental and will change in future versions.\n',
    successDescription: 'The new function was successfully created.',
  })
  .input(CreateFunctionRequestSchema)
  .output(FunctionInfoSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getFunctionsName = os
  .route({
    method: 'GET',
    path: '/functions/{name}',
    tags: ['Functions'],
    summary: 'Get a function',
    description: 'Gets a function from within a parent catalog and schema.',
    successDescription: 'The function was successfully retrieved.',
  })
  .input(
    type({
      name: type('string'),
      'include_browse?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    }),
  )
  .output(FunctionInfoSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteFunctionsName = os
  .route({
    method: 'DELETE',
    path: '/functions/{name}',
    tags: ['Functions'],
    summary: 'Delete a function',
    description: 'Deletes the function that matches the supplied name.',
    successDescription: 'The function was successfully deleted.',
  })
  .input(type({ name: type('string') }))
  .output(type('unknown'))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchFunctionsName = os
  .route({
    method: 'PATCH',
    path: '/functions/{name}',
    tags: ['Functions'],
    summary: 'Update a function owner',
    description: 'Transfers ownership of a function to an existing user.',
    successDescription: 'The function owner was successfully updated.',
  })
  .input(
    type({
      name: type('string'),
      owner: type('string').describe(
        'Username of the new owner. Only a metastore admin can transfer a function to another user.',
      ),
    }),
  )
  .output(FunctionInfoSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
