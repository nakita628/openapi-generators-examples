import { os } from '@orpc/server'
import {
  CreateUserDefinedFunctionRequestSchema,
  CreateUserDefinedFunctionResponseSchema,
} from '../components'

export const postXAmzTargetAWSGlueCreateUserDefinedFunction = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AWSGlue.CreateUserDefinedFunction',
    description: 'Creates a new function definition in the Data Catalog.',
    successDescription: 'Success',
  })
  .input(CreateUserDefinedFunctionRequestSchema)
  .output(CreateUserDefinedFunctionResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
