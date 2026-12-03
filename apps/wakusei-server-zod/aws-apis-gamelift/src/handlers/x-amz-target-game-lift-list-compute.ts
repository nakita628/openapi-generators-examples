import { os } from '@orpc/server'
import * as z from 'zod'
import {
  FleetIdOrArnSchema,
  ListComputeOutputSchema,
  LocationStringModelSchema,
} from '../components'

export const postXAmzTargetGameLiftListCompute = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=GameLift.ListCompute',
    description:
      'Retrieves all compute resources registered to a fleet in your Amazon Web Services account. You can filter the result set by location.',
    successDescription: 'Success',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })
