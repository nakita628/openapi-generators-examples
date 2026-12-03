import { os } from '@orpc/server'
import * as z from 'zod'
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
    z.object({
      MaxResults: z.string().exactOptional(),
      NextToken: z.string().exactOptional(),
      FleetArn: z.string().min(20).max(2048).meta({ description: 'The ARN of the fleet.' }),
    }),
  )
  .output(ListDevicesResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
