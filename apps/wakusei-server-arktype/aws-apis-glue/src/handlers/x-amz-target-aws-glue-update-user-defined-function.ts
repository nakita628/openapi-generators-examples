import { os } from '@orpc/server'
import {
  UpdateUserDefinedFunctionRequestSchema,
  UpdateUserDefinedFunctionResponseSchema,
} from '../components'

export const postXAmzTargetAWSGlueUpdateUserDefinedFunction = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AWSGlue.UpdateUserDefinedFunction',
    description: 'Updates an existing function definition in the Data Catalog.',
    successDescription: 'Success',
  })
  .input(UpdateUserDefinedFunctionRequestSchema)
  .output(UpdateUserDefinedFunctionResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
