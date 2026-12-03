import { os } from '@orpc/server'
import * as v from 'valibot'
import { ListDevicesResponseSchema } from '../components'

export const postListDevices = os
  .route({
    method: 'POST',
    path: '/listDevices',
    description: 'Retrieves a list of devices registered with the specified fleet.',
    deprecated: true,
    successDescription: 'Success',
  })
  .input(
    v.object({
      MaxResults: v.optional(v.string()),
      NextToken: v.optional(v.string()),
      FleetArn: v.pipe(
        v.pipe(v.string(), v.minCodePoints(20), v.maxCodePoints(2048)),
        v.description('The ARN of the fleet.'),
      ),
    }),
  )
  .output(ListDevicesResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
