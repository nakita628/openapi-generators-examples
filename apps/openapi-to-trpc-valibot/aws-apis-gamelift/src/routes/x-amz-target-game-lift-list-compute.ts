import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import {
  FleetIdOrArnSchema,
  ListComputeOutputSchema,
  LocationStringModelSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetGameLiftListComputeRouter = t.router({
  postXAmzTargetGameLiftListCompute: t.procedure
    .input(
      v.object({
        Limit: v.optional(v.string()),
        NextToken: v.optional(v.string()),
        FleetId: v.intersect([
          FleetIdOrArnSchema,
          v.pipe(
            v.any(),
            v.description(
              'A unique identifier for the fleet the compute resources are registered to.',
            ),
          ),
        ]),
        Location: v.optional(
          v.intersect([
            LocationStringModelSchema,
            v.pipe(
              v.any(),
              v.description(
                'The name of the custom location that the compute resources are assigned to.',
              ),
            ),
          ]),
        ),
      }),
    )
    .output(ListComputeOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
