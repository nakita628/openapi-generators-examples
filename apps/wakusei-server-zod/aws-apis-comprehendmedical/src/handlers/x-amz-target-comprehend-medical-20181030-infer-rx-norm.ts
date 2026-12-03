import { os } from '@orpc/server'
import { InferRxNormRequestSchema, InferRxNormResponseSchema } from '../components'

export const postXAmzTargetComprehendMedical20181030InferRxNorm = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=ComprehendMedical_20181030.InferRxNorm',
    description:
      'InferRxNorm detects medications as entities listed in a patient record and links to the normalized concept identifiers in the RxNorm database from the National Library of Medicine. Amazon Comprehend Medical only detects medical entities in English language texts. ',
    successDescription: 'Success',
  })
  .input(InferRxNormRequestSchema)
  .output(InferRxNormResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
