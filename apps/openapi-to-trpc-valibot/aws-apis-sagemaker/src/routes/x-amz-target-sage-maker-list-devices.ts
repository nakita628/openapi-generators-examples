import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { EntityNameSchema, ListDevicesResponseSchema, TimestampSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetSageMakerListDevicesRouter = t.router({
  postXAmzTargetSageMakerListDevices: t.procedure
    .input(
      v.partial(
        v.object({
          MaxResults: v.string(),
          NextToken: v.string(),
          LatestHeartbeatAfter: v.intersect([
            TimestampSchema,
            v.pipe(v.any(), v.description('Select fleets where the job was updated after X')),
          ]),
          ModelName: v.intersect([
            EntityNameSchema,
            v.pipe(
              v.any(),
              v.description(
                'A filter that searches devices that contains this name in any of their models.',
              ),
            ),
          ]),
          DeviceFleetName: v.intersect([
            EntityNameSchema,
            v.pipe(
              v.any(),
              v.description('Filter for fleets containing this name in their device fleet name.'),
            ),
          ]),
        }),
      ),
    )
    .output(ListDevicesResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
