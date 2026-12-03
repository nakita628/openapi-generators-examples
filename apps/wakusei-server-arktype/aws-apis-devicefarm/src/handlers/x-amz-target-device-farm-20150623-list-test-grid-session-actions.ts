import { os } from '@orpc/server'
import { type } from 'arktype'
import { DeviceFarmArnSchema, ListTestGridSessionActionsResultSchema } from '../components'

export const postXAmzTargetDeviceFarm20150623ListTestGridSessionActions = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=DeviceFarm_20150623.ListTestGridSessionActions',
    description: 'Returns a list of the actions taken in a <a>TestGridSession</a>.',
    successDescription: 'Success',
  })
  .input(
    type({
      'maxResult?': type('string'),
      'nextToken?': type('string'),
      sessionArn: type(DeviceFarmArnSchema).and(
        type('unknown').describe('The ARN of the session to retrieve.'),
      ),
    }),
  )
  .output(ListTestGridSessionActionsResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
