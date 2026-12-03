import { os } from '@orpc/server'
import { type } from 'arktype'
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
    type({
      'Limit?': type('string'),
      'NextToken?': type('string'),
      FleetId: type(FleetIdOrArnSchema).and(
        type('unknown').describe(
          'A unique identifier for the fleet the compute resources are registered to.',
        ),
      ),
      'Location?': type(LocationStringModelSchema).and(
        type('unknown').describe(
          'The name of the custom location that the compute resources are assigned to.',
        ),
      ),
    }),
  )
  .output(ListComputeOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
