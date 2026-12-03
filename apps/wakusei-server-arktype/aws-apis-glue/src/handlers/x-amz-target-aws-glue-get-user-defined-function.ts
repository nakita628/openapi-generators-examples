import { os } from '@orpc/server'
import {
  GetUserDefinedFunctionRequestSchema,
  GetUserDefinedFunctionResponseSchema,
} from '../components'

export const postXAmzTargetAWSGlueGetUserDefinedFunction = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AWSGlue.GetUserDefinedFunction',
    description: 'Retrieves a specified function definition from the Data Catalog.',
    successDescription: 'Success',
  })
  .input(GetUserDefinedFunctionRequestSchema)
  .output(GetUserDefinedFunctionResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
