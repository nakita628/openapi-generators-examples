import { os } from '@orpc/server'
import * as z from 'zod'
import { GoogleDirectoryListResponseSchema, GoogleDirectoryResponseSchema } from '../components'

export const getGoogleDirectories = os
  .route({
    method: 'GET',
    path: '/google_directories',
    tags: ['Google Directories'],
    summary: 'List Google Directories',
    successDescription: 'Google Directory Response',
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
  .output(GoogleDirectoryListResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getGoogleDirectoriesId = os
  .route({
    method: 'GET',
    path: '/google_directories/{id}',
    tags: ['Google Directories'],
    summary: 'Show Google Directory',
    successDescription: 'Google Directory Response',
  })
  .input(z.object({ id: z.string() }))
  .output(GoogleDirectoryResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
