import { os } from '@orpc/server'
import * as z from 'zod'
import { OktaDirectoryListResponseSchema, OktaDirectoryResponseSchema } from '../components'

export const getOktaDirectoriesId = os
  .route({
    method: 'GET',
    path: '/okta_directories/{id}',
    tags: ['Okta Directories'],
    summary: 'Show Okta Directory',
    successDescription: 'Okta Directory Response',
  })
  .input(z.object({ id: z.string() }))
  .output(OktaDirectoryResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getOktaDirectories = os
  .route({
    method: 'GET',
    path: '/okta_directories',
    tags: ['Okta Directories'],
    summary: 'List Okta Directories',
    successDescription: 'Okta Directory Response',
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
  .output(OktaDirectoryListResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
