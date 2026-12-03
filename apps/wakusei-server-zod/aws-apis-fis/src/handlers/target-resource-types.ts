import { os } from '@orpc/server'
import * as z from 'zod'
import {
  GetTargetResourceTypeResponseSchema,
  ListTargetResourceTypesResponseSchema,
} from '../components'

export const getTargetResourceTypesResourceType = os
  .route({
    method: 'GET',
    path: '/targetResourceTypes/{resourceType}',
    description: 'Gets information about the specified resource type.',
    successDescription: 'Success',
  })
  .input(z.object({ resourceType: z.string().regex(/[\S]+/).max(128) }))
  .output(GetTargetResourceTypeResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getTargetResourceTypes = os
  .route({
    method: 'GET',
    path: '/targetResourceTypes',
    description: 'Lists the target resource types.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      maxResults: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(100),
        )
        .exactOptional(),
      nextToken: z.string().regex(/[\S]+/).min(1).max(1024).exactOptional(),
    }),
  )
  .output(ListTargetResourceTypesResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
