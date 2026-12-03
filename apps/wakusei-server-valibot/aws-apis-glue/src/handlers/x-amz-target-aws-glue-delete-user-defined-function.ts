import { os } from '@orpc/server'
import {
  DeleteUserDefinedFunctionRequestSchema,
  DeleteUserDefinedFunctionResponseSchema,
} from '../components'

export const postXAmzTargetAWSGlueDeleteUserDefinedFunction = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AWSGlue.DeleteUserDefinedFunction',
    description: 'Deletes an existing function definition from the Data Catalog.',
    successDescription: 'Success',
  })
  .input(DeleteUserDefinedFunctionRequestSchema)
  .output(DeleteUserDefinedFunctionResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
