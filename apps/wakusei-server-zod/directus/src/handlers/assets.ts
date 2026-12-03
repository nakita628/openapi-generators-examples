import { os } from '@orpc/server'
import * as z from 'zod'

export const getAssetsId = os
  .route({
    method: 'GET',
    path: '/assets/{id}',
    tags: ['Assets'],
    summary: 'Get an Asset',
    description: 'Image typed files can be dynamically resized and transformed to fit any need.',
    successDescription: 'Successful request',
  })
  .input(
    z.object({
      id: z.string(),
      key: z.string().exactOptional(),
      transforms: z.string().exactOptional(),
      download: z.stringbool().exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
