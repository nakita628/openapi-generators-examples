import { os } from '@orpc/server'
import { DescribeFlywheelRequestSchema, DescribeFlywheelResponseSchema } from '../components'

export const postXAmzTargetComprehend20171127DescribeFlywheel = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=Comprehend_20171127.DescribeFlywheel',
    description:
      'Provides configuration information about the flywheel. For more information about flywheels, see <a href="https://docs.aws.amazon.com/comprehend/latest/dg/flywheels-about.html"> Flywheel overview</a> in the <i>Amazon Comprehend Developer Guide</i>.',
    successDescription: 'Success',
  })
  .input(DescribeFlywheelRequestSchema)
  .output(DescribeFlywheelResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
