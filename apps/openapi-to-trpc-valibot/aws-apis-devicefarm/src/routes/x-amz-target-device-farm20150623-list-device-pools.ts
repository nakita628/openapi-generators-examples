import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import {
  AmazonResourceNameSchema,
  DevicePoolTypeSchema,
  ListDevicePoolsResultSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetDeviceFarm20150623ListDevicePoolsRouter = t.router({
  postXAmzTargetDeviceFarm20150623ListDevicePools: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
