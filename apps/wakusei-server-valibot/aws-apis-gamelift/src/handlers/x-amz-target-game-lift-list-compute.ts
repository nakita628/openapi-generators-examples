import { os } from '@orpc/server'
import * as v from 'valibot'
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })
