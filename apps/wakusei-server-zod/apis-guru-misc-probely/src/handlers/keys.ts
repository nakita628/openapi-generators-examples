import { os } from '@orpc/server'
import * as z from 'zod'
import {
  APIKeySchema,
  IdSchema,
  KeySchema,
  PaginationCountSchema,
  PaginationLengthSchema,
  PaginationPageSchema,
  PaginationPageTotalSchema,
} from '../components'

export const getKeys = os
  .route({
    method: 'GET',
    path: '/keys/',
    tags: ['API Keys'],
    summary: 'List API keys allowed to operate on account',
    successDescription: 'API Key list',
  })
  .input(
    z.object({
      page: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .meta({ examples: [1] })
        .exactOptional(),
      length: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .default(10)
        .exactOptional(),
      ordering: z
        .string()
        .meta({ examples: ['-changed'] })
        .exactOptional(),
      search: z.string().exactOptional(),
    }),
  )
  .output(
    z.object({
      count: PaginationCountSchema.exactOptional(),
      length: PaginationLengthSchema.exactOptional(),
      page: PaginationPageSchema.exactOptional(),
      page_total: PaginationPageTotalSchema.exactOptional(),
      results: z.array(KeySchema).meta({ description: 'API key objects' }).exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postKeys = os
  .route({
    method: 'POST',
    path: '/keys/',
    tags: ['API Keys'],
    summary: 'Create account API key',
    successStatus: 201,
    successDescription: 'API Key object',
  })
  .input(APIKeySchema)
  .output(APIKeySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getKeysId = os
  .route({
    method: 'GET',
    path: '/keys/{id}/',
    tags: ['API Keys'],
    summary: 'Retrieve account API key',
    successDescription: 'API Key object',
  })
  .input(z.object({ id: IdSchema }))
  .output(APIKeySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteKeysId = os
  .route({
    method: 'DELETE',
    path: '/keys/{id}/',
    tags: ['API Keys'],
    summary: 'Delete account API key',
    successStatus: 204,
    successDescription: 'Success',
  })
  .input(z.object({ id: IdSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
