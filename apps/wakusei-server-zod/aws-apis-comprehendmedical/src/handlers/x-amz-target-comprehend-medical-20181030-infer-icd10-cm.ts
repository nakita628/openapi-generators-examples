import { os } from '@orpc/server'
import { InferICD10CMRequestSchema, InferICD10CMResponseSchema } from '../components'

export const postXAmzTargetComprehendMedical20181030InferICD10CM = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=ComprehendMedical_20181030.InferICD10CM',
    description:
      'InferICD10CM detects medical conditions as entities listed in a patient record and links those entities to normalized concept identifiers in the ICD-10-CM knowledge base from the Centers for Disease Control. Amazon Comprehend Medical only detects medical entities in English language texts. ',
    successDescription: 'Success',
  })
  .input(InferICD10CMRequestSchema)
  .output(InferICD10CMResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
