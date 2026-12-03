import { os } from '@orpc/server'
import * as z from 'zod'
import { ListServiceVersionsResponseSchema } from '../components'

export const getServiceVersions = os
  .route({
    method: 'GET',
    path: '/service_versions',
    tags: ['Service'],
    summary: 'List service versions',
    successDescription: 'Response',
  })
  .input(
    z.object({
      visible_until: z
        .enum(['end-of-availability', 'end-of-life'])
        .default('end-of-availability')
        .exactOptional(),
    }),
  )
  .output(ListServiceVersionsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
