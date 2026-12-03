import { os } from '@orpc/server'
import * as z from 'zod'
import {
  AmazonResourceNameSchema,
  DevicePoolTypeSchema,
  ListDevicePoolsResultSchema,
} from '../components'

export const postXAmzTargetDeviceFarm20150623ListDevicePools = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=DeviceFarm_20150623.ListDevicePools',
    description: 'Gets information about device pools.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      nextToken: z.string().exactOptional(),
      arn: z.intersection(
        AmazonResourceNameSchema,
        z.any().meta({ description: 'The project ARN.' }),
      ),
      type: z
        .intersection(
          DevicePoolTypeSchema,
          z
            .any()
            .meta({
              description:
                "<p>The device pools' type.</p> <p>Allowed values include:</p> <ul> <li> <p>CURATED: A device pool that is created and managed by AWS Device Farm.</p> </li> <li> <p>PRIVATE: A device pool that is created and managed by the device pool developer.</p> </li> </ul>",
            }),
        )
        .exactOptional(),
    }),
  )
  .output(ListDevicePoolsResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
