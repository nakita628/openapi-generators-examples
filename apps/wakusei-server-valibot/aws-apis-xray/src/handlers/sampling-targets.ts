import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      SamplingStatisticsDocuments: v.pipe(
        v.pipe(v.array(SamplingStatisticsDocumentSchema), v.maxLength(25)),
        v.description('Information about rules that the service is using to sample requests.'),
      ),
    }),
  )
  .output(GetSamplingTargetsResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
