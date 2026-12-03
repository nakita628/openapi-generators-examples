import { os } from '@orpc/server'
import { DescribeActivityInputSchema, DescribeActivityOutputSchema } from '../components'

export const postXAmzTargetAWSStepFunctionsDescribeActivity = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AWSStepFunctions.DescribeActivity',
    description:
      '<p>Describes an activity.</p> <note> <p>This operation is eventually consistent. The results are best effort and may not reflect very recent updates and changes.</p> </note>',
    successDescription: 'Success',
  })
  .input(DescribeActivityInputSchema)
  .output(DescribeActivityOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
