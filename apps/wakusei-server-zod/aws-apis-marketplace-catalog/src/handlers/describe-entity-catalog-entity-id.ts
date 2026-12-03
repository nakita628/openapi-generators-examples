import { os } from '@orpc/server'
import * as z from 'zod'
import { DescribeEntityResponseSchema } from '../components'

export const getDescribeEntityCatalogEntityId = os
  .route({
    method: 'GET',
    path: '/DescribeEntity#catalog&entityId',
    description: 'Returns the metadata and content of the entity.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      catalog: z
        .string()
        .regex(/^[a-zA-Z]+$/)
        .min(1)
        .max(64),
      entityId: z
        .string()
        .regex(/^[\w\-]+$/)
        .min(1)
        .max(255),
    }),
  )
  .output(DescribeEntityResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
