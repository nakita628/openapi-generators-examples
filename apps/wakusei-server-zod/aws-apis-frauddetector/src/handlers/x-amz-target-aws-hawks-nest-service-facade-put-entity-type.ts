import { os } from '@orpc/server'
import { PutEntityTypeRequestSchema, PutEntityTypeResultSchema } from '../components'

export const postXAmzTargetAWSHawksNestServiceFacadePutEntityType = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AWSHawksNestServiceFacade.PutEntityType',
    description:
      'Creates or updates an entity type. An entity represents who is performing the event. As part of a fraud prediction, you pass the entity ID to indicate the specific entity who performed the event. An entity type classifies the entity. Example classifications include customer, merchant, or account.',
    successDescription: 'Success',
  })
  .input(PutEntityTypeRequestSchema)
  .output(PutEntityTypeResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
