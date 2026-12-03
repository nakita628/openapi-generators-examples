import { os } from '@orpc/server'
import { type } from 'arktype'
import {
  ComprehendFlywheelArnSchema,
  FlywheelIterationFilterSchema,
  ListFlywheelIterationHistoryResponseSchema,
} from '../components'

export const postXAmzTargetComprehend20171127ListFlywheelIterationHistory = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=Comprehend_20171127.ListFlywheelIterationHistory',
    description:
      'Information about the history of a flywheel iteration. For more information about flywheels, see <a href="https://docs.aws.amazon.com/comprehend/latest/dg/flywheels-about.html"> Flywheel overview</a> in the <i>Amazon Comprehend Developer Guide</i>.',
    successDescription: 'Success',
  })
  .input(
    type({
      'MaxResults?': type('string'),
      'NextToken?': type('string'),
      FlywheelArn: type(ComprehendFlywheelArnSchema).and(
        type('unknown').describe('The ARN of the flywheel.'),
      ),
      'Filter?': type(FlywheelIterationFilterSchema).and(
        type('unknown').describe('Filter the flywheel iteration history based on creation time.'),
      ),
    }),
  )
  .output(ListFlywheelIterationHistoryResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
