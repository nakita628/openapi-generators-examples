import { os } from '@orpc/server'
import { type } from 'arktype'
import { FlywheelFilterSchema, ListFlywheelsResponseSchema } from '../components'

export const postXAmzTargetComprehend20171127ListFlywheels = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=Comprehend_20171127.ListFlywheels',
    description: 'Gets a list of the flywheels that you have created.',
    successDescription: 'Success',
  })
  .input(
    type({
      'MaxResults?': type('string'),
      'NextToken?': type('string'),
      'Filter?': type(FlywheelFilterSchema).and(
        type('unknown').describe(
          'Filters the flywheels that are returned. You can filter flywheels on their status, or the date and time that they were submitted. You can only set one filter at a time. ',
        ),
      ),
    }),
  )
  .output(ListFlywheelsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
