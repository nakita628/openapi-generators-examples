import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      MaxResults: v.optional(v.string()),
      NextToken: v.optional(v.string()),
      FlywheelArn: v.intersect([
        ComprehendFlywheelArnSchema,
        v.pipe(v.any(), v.description('The ARN of the flywheel.')),
      ]),
      Filter: v.optional(
        v.intersect([
          FlywheelIterationFilterSchema,
          v.pipe(
            v.any(),
            v.description('Filter the flywheel iteration history based on creation time.'),
          ),
        ]),
      ),
    }),
  )
  .output(ListFlywheelIterationHistoryResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
