import { os } from '@orpc/server'
import { type } from 'arktype'
import {
  DateTimeSchema,
  DeviceFarmArnSchema,
  ListTestGridSessionsResultSchema,
  TestGridSessionStatusSchema,
} from '../components'

export const postXAmzTargetDeviceFarm20150623ListTestGridSessions = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=DeviceFarm_20150623.ListTestGridSessions',
    description: 'Retrieves a list of sessions for a <a>TestGridProject</a>.',
    successDescription: 'Success',
  })
  .input(
    type({
      'maxResult?': type('string'),
      'nextToken?': type('string'),
      projectArn: type(DeviceFarmArnSchema).and(
        type('unknown').describe('ARN of a <a>TestGridProject</a>.'),
      ),
      'status?': type(TestGridSessionStatusSchema).and(
        type('unknown').describe('Return only sessions in this state.'),
      ),
      'creationTimeAfter?': type(DateTimeSchema).and(
        type('unknown').describe('Return only sessions created after this time.'),
      ),
      'creationTimeBefore?': type(DateTimeSchema).and(
        type('unknown').describe('Return only sessions created before this time.'),
      ),
      'endTimeAfter?': type(DateTimeSchema).and(
        type('unknown').describe('Return only sessions that ended after this time.'),
      ),
      'endTimeBefore?': type(DateTimeSchema).and(
        type('unknown').describe('Return only sessions that ended before this time.'),
      ),
    }),
  )
  .output(ListTestGridSessionsResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
