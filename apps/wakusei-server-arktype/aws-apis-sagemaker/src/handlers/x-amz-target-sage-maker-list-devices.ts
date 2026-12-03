import { os } from '@orpc/server'
import { type } from 'arktype'
import { EntityNameSchema, ListDevicesResponseSchema, TimestampSchema } from '../components'

export const postXAmzTargetSageMakerListDevices = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=SageMaker.ListDevices',
    description: 'A list of devices.',
    successDescription: 'Success',
  })
  .input(
    type({
      'MaxResults?': type('string'),
      'NextToken?': type('string'),
      'LatestHeartbeatAfter?': type(TimestampSchema).and(
        type('unknown').describe('Select fleets where the job was updated after X'),
      ),
      'ModelName?': type(EntityNameSchema).and(
        type('unknown').describe(
          'A filter that searches devices that contains this name in any of their models.',
        ),
      ),
      'DeviceFleetName?': type(EntityNameSchema).and(
        type('unknown').describe(
          'Filter for fleets containing this name in their device fleet name.',
        ),
      ),
    }),
  )
  .output(ListDevicesResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
