import { os } from '@orpc/server'
import { type } from 'arktype'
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
    type({
      'MaxResults?': type('string'),
      'NextToken?': type('string'),
      FleetArn: type('string')
        .narrow((data, ctx) => [...data].length >= 20 || ctx.mustBe('at least 20 characters'))
        .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'))
        .describe('The ARN of the fleet.'),
    }),
  )
  .output(ListDevicesResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
