import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  AmazonResourceNameSchema,
  DevicePoolTypeSchema,
  ListDevicePoolsResultSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetDeviceFarm20150623ListDevicePoolsRouter = t.router({
  postXAmzTargetDeviceFarm20150623ListDevicePools: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
