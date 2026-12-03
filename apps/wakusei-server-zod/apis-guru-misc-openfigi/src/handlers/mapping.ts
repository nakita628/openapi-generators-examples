import { os } from '@orpc/server'
import * as z from 'zod'
import { BulkMappingJobResultSchema, BulkMappingJobSchema } from '../components'

export const postMapping = os
  .route({
    method: 'POST',
    path: '/mapping',
    description: 'Allows mapping from third-party identifiers to FIGIs.',
    successDescription: 'A list of FIGIs and their metadata.',
  })
  .input(BulkMappingJobSchema)
  .output(BulkMappingJobResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getMappingValuesKey = os
  .route({
    method: 'GET',
    path: '/mapping/values/{key}',
    description: 'Get values for enum-like fields.',
    successDescription: 'The list of values.',
  })
  .input(
    z.object({
      key: z.enum([
        'idType',
        'exchCode',
        'micCode',
        'currency',
        'marketSecDes',
        'securityType',
        'securityType2',
      ]),
    }),
  )
  .output(z.object({ values: z.array(z.string()).exactOptional() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
