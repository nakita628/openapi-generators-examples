import { os } from '@orpc/server'
import { TerminateAppRequestSchema, TerminateAppResponseSchema } from '../components'

export const postXAmzTargetAWSServerMigrationServiceV20161024TerminateApp = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AWSServerMigrationService_V2016_10_24.TerminateApp',
    description: 'Terminates the stack for the specified application.',
    successDescription: 'Success',
  })
  .input(TerminateAppRequestSchema)
  .output(TerminateAppResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
