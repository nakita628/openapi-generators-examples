import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { EntityNameSchema, ListDevicesResponseSchema, TimestampSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetSageMakerListDevicesRouter = t.router({
  postXAmzTargetSageMakerListDevices: t.procedure
    .input(
      z.object({
        MaxResults: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
        LatestHeartbeatAfter: z
          .intersection(
            TimestampSchema,
            z.any().meta({ description: 'Select fleets where the job was updated after X' }),
          )
          .exactOptional(),
        ModelName: z
          .intersection(
            EntityNameSchema,
            z
              .any()
              .meta({
                description:
                  'A filter that searches devices that contains this name in any of their models.',
              }),
          )
          .exactOptional(),
        DeviceFleetName: z
          .intersection(
            EntityNameSchema,
            z
              .any()
              .meta({
                description: 'Filter for fleets containing this name in their device fleet name.',
              }),
          )
          .exactOptional(),
      }),
    )
    .output(ListDevicesResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
