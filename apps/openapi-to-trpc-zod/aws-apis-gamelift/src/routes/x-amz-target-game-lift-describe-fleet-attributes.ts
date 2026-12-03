import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { DescribeFleetAttributesOutputSchema, FleetIdOrArnListSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetGameLiftDescribeFleetAttributesRouter = t.router({
  postXAmzTargetGameLiftDescribeFleetAttributes: t.procedure
    .input(
      z.object({
        Limit: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
        FleetIds: z
          .intersection(
            FleetIdOrArnListSchema,
            z
              .any()
              .meta({
                description:
                  'A list of unique fleet identifiers to retrieve attributes for. You can use either the fleet ID or ARN value. To retrieve attributes for all current fleets, do not include this parameter. ',
              }),
          )
          .exactOptional(),
      }),
    )
    .output(DescribeFleetAttributesOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
