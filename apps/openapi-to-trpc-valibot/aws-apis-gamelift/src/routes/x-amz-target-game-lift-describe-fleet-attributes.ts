import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { DescribeFleetAttributesOutputSchema, FleetIdOrArnListSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetGameLiftDescribeFleetAttributesRouter = t.router({
  postXAmzTargetGameLiftDescribeFleetAttributes: t.procedure
    .input(
      v.partial(
        v.object({
          Limit: v.string(),
          NextToken: v.string(),
          FleetIds: v.intersect([
            FleetIdOrArnListSchema,
            v.pipe(
              v.any(),
              v.description(
                'A list of unique fleet identifiers to retrieve attributes for. You can use either the fleet ID or ARN value. To retrieve attributes for all current fleets, do not include this parameter. ',
              ),
            ),
          ]),
        }),
      ),
    )
    .output(DescribeFleetAttributesOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
