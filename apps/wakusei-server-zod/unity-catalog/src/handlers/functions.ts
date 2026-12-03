import { os } from '@orpc/server'
import * as z from 'zod'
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
    z.object({
      catalog_name: z.string(),
      schema_name: z.string(),
      max_results: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32().max(1000),
        )
        .exactOptional(),
      page_token: z.string().exactOptional(),
      include_browse: z.stringbool().default(false).exactOptional(),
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
    z.object({ name: z.string(), include_browse: z.stringbool().default(false).exactOptional() }),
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
  .input(z.object({ name: z.string() }))
  .output(z.any())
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
    z.object({
      name: z.string(),
      owner: z
        .string()
        .meta({
          description:
            'Username of the new owner. Only a metastore admin can transfer a function to another user.',
        }),
    }),
  )
  .output(FunctionInfoSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
