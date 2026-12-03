import { os } from '@orpc/server'
import { type } from 'arktype'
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
    type({
      SamplingStatisticsDocuments: type(type(SamplingStatisticsDocumentSchema).array())
        .and(type('unknown[] <= 25'))
        .describe('Information about rules that the service is using to sample requests.'),
    }),
  )
  .output(GetSamplingTargetsResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
