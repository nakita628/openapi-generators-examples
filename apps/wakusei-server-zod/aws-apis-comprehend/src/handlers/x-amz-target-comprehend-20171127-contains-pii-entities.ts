import { os } from '@orpc/server'
import { ContainsPiiEntitiesRequestSchema, ContainsPiiEntitiesResponseSchema } from '../components'

export const postXAmzTargetComprehend20171127ContainsPiiEntities = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=Comprehend_20171127.ContainsPiiEntities',
    description:
      'Analyzes input text for the presence of personally identifiable information (PII) and returns the labels of identified PII entity types such as name, address, bank account number, or phone number.',
    successDescription: 'Success',
  })
  .input(ContainsPiiEntitiesRequestSchema)
  .output(ContainsPiiEntitiesResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
