import { os } from '@orpc/server'
import * as v from 'valibot'
import { EntityNameSchema, ListDevicesResponseSchema, TimestampSchema } from '../components'

export const postXAmzTargetSageMakerListDevices = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=SageMaker.ListDevices',
    description: 'A list of devices.',
    successDescription: 'Success',
  })
  .input(
    v.object({
      MaxResults: v.optional(v.string()),
      NextToken: v.optional(v.string()),
      LatestHeartbeatAfter: v.optional(
        v.intersect([
          TimestampSchema,
          v.pipe(v.any(), v.description('Select fleets where the job was updated after X')),
        ]),
      ),
      ModelName: v.optional(
        v.intersect([
          EntityNameSchema,
          v.pipe(
            v.any(),
            v.description(
              'A filter that searches devices that contains this name in any of their models.',
            ),
          ),
        ]),
      ),
      DeviceFleetName: v.optional(
        v.intersect([
          EntityNameSchema,
          v.pipe(
            v.any(),
            v.description('Filter for fleets containing this name in their device fleet name.'),
          ),
        ]),
      ),
    }),
  )
  .output(ListDevicesResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
