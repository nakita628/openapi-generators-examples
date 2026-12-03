import { os } from '@orpc/server'
import { DescribeMapRunInputSchema, DescribeMapRunOutputSchema } from '../components'

export const postXAmzTargetAWSStepFunctionsDescribeMapRun = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AWSStepFunctions.DescribeMapRun',
    description:
      'Provides information about a Map Run\'s configuration, progress, and results. For more information, see <a href="https://docs.aws.amazon.com/step-functions/latest/dg/concepts-examine-map-run.html">Examining Map Run</a> in the <i>Step Functions Developer Guide</i>.',
    successDescription: 'Success',
  })
  .input(DescribeMapRunInputSchema)
  .output(DescribeMapRunOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
