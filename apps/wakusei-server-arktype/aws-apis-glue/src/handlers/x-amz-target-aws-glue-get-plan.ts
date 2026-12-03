import { os } from '@orpc/server'
import { GetPlanRequestSchema, GetPlanResponseSchema } from '../components'

export const postXAmzTargetAWSGlueGetPlan = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AWSGlue.GetPlan',
    description: 'Gets code to perform a specified mapping.',
    successDescription: 'Success',
  })
  .input(GetPlanRequestSchema)
  .output(GetPlanResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
