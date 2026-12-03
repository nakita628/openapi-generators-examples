import { os } from '@orpc/server'
import * as z from 'zod'
import { EntraDirectoryListResponseSchema, EntraDirectoryResponseSchema } from '../components'

export const getEntraDirectories = os
  .route({
    method: 'GET',
    path: '/entra_directories',
    tags: ['Entra Directories'],
    summary: 'List Entra Directories',
    successDescription: 'Entra Directory Response',
  })
  .input(
    z.object({
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(100),
        )
        .exactOptional(),
      page_cursor: z.string().exactOptional(),
      name: z.string().exactOptional(),
    }),
  )
  .output(EntraDirectoryListResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getEntraDirectoriesId = os
  .route({
    method: 'GET',
    path: '/entra_directories/{id}',
    tags: ['Entra Directories'],
    summary: 'Show Entra Directory',
    successDescription: 'Entra Directory Response',
  })
  .input(z.object({ id: z.string() }))
  .output(EntraDirectoryResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
