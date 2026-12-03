import { os } from '@orpc/server'
import {
  DescribeFlywheelIterationRequestSchema,
  DescribeFlywheelIterationResponseSchema,
} from '../components'

export const postXAmzTargetComprehend20171127DescribeFlywheelIteration = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=Comprehend_20171127.DescribeFlywheelIteration',
    description:
      'Retrieve the configuration properties of a flywheel iteration. For more information about flywheels, see <a href="https://docs.aws.amazon.com/comprehend/latest/dg/flywheels-about.html"> Flywheel overview</a> in the <i>Amazon Comprehend Developer Guide</i>.',
    successDescription: 'Success',
  })
  .input(DescribeFlywheelIterationRequestSchema)
  .output(DescribeFlywheelIterationResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
