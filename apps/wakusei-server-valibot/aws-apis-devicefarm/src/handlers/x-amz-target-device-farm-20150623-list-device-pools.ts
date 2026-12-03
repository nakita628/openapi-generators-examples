import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      nextToken: v.optional(v.string()),
      arn: v.intersect([
        AmazonResourceNameSchema,
        v.pipe(v.any(), v.description('The project ARN.')),
      ]),
      type: v.optional(
        v.intersect([
          DevicePoolTypeSchema,
          v.pipe(
            v.any(),
            v.description(
              "<p>The device pools' type.</p> <p>Allowed values include:</p> <ul> <li> <p>CURATED: A device pool that is created and managed by AWS Device Farm.</p> </li> <li> <p>PRIVATE: A device pool that is created and managed by the device pool developer.</p> </li> </ul>",
            ),
          ),
        ]),
      ),
    }),
  )
  .output(ListDevicePoolsResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
