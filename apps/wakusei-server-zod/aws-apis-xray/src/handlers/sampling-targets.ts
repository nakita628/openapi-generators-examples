import { os } from '@orpc/server'
import * as z from 'zod'
import { GetSamplingTargetsResultSchema, SamplingStatisticsDocumentSchema } from '../components'

export const postSamplingTargets = os
  .route({
    method: 'POST',
    path: '/SamplingTargets',
    description:
      'Requests a sampling quota for rules that the service is using to sample requests. ',
    successDescription: 'Success',
  })
  .input(
    z.object({
      SamplingStatisticsDocuments: z
        .array(SamplingStatisticsDocumentSchema)
        .max(25)
        .meta({
          description: 'Information about rules that the service is using to sample requests.',
        }),
    }),
  )
  .output(GetSamplingTargetsResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
