import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { DescribeFleetMetadataResponseSchema } from '../components'

const t = initTRPC.create()

export const describeFleetMetadataRouter = t.router({
  postDescribeFleetMetadata: t.procedure
    .input(
      v.object({
        FleetArn: v.pipe(
          v.pipe(v.string(), v.minCodePoints(20), v.maxCodePoints(2048)),
          v.description('The Amazon Resource Name (ARN) of the fleet.'),
        ),
      }),
    )
    .output(DescribeFleetMetadataResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
