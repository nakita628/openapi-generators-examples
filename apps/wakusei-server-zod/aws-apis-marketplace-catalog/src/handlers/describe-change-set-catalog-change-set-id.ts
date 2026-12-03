import { os } from '@orpc/server'
import * as z from 'zod'
import { DescribeChangeSetResponseSchema } from '../components'

export const getDescribeChangeSetCatalogChangeSetId = os
  .route({
    method: 'GET',
    path: '/DescribeChangeSet#catalog&changeSetId',
    description: 'Provides information about a given change set.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      catalog: z
        .string()
        .regex(/^[a-zA-Z]+$/)
        .min(1)
        .max(64),
      changeSetId: z
        .string()
        .regex(/^[\w\-]+$/)
        .min(1)
        .max(255),
    }),
  )
  .output(DescribeChangeSetResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
