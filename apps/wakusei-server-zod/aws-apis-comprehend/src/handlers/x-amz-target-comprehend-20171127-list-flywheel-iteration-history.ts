import { os } from '@orpc/server'
import * as z from 'zod'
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
    z.object({
      MaxResults: z.string().exactOptional(),
      NextToken: z.string().exactOptional(),
      FlywheelArn: z.intersection(
        ComprehendFlywheelArnSchema,
        z.any().meta({ description: 'The ARN of the flywheel.' }),
      ),
      Filter: z
        .intersection(
          FlywheelIterationFilterSchema,
          z
            .any()
            .meta({ description: 'Filter the flywheel iteration history based on creation time.' }),
        )
        .exactOptional(),
    }),
  )
  .output(ListFlywheelIterationHistoryResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
