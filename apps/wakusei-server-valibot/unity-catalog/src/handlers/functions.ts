import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      catalog_name: v.string(),
      schema_name: v.string(),
      max_results: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 1000 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
          v.maxValue(1000),
        ),
      ),
      page_token: v.optional(v.string()),
      include_browse: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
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
    v.object({
      name: v.string(),
      include_browse: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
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
  .input(v.object({ name: v.string() }))
  .output(v.any())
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
    v.object({
      name: v.string(),
      owner: v.pipe(
        v.string(),
        v.description(
          'Username of the new owner. Only a metastore admin can transfer a function to another user.',
        ),
      ),
    }),
  )
  .output(FunctionInfoSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
