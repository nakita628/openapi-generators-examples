import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  FleetIdOrArnSchema,
  ListComputeOutputSchema,
  LocationStringModelSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetGameLiftListComputeRouter = t.router({
  postXAmzTargetGameLiftListCompute: t.procedure
    .input(
      z.object({
        Limit: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
        FleetId: z.intersection(
          FleetIdOrArnSchema,
          z
            .any()
            .meta({
              description:
                'A unique identifier for the fleet the compute resources are registered to.',
            }),
        ),
        Location: z
          .intersection(
            LocationStringModelSchema,
            z
              .any()
              .meta({
                description:
                  'The name of the custom location that the compute resources are assigned to.',
              }),
          )
          .exactOptional(),
      }),
    )
    .output(ListComputeOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
