import { os } from '@orpc/server'
import { type } from 'arktype'
import { GetBlueprintRunsResponseSchema, NameStringSchema } from '../components'

export const postXAmzTargetAWSGlueGetBlueprintRuns = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AWSGlue.GetBlueprintRuns',
    description: 'Retrieves the details of blueprint runs for a specified blueprint.',
    successDescription: 'Success',
  })
  .input(
    type({
      'MaxResults?': type('string'),
      'NextToken?': type('string'),
      BlueprintName: type(NameStringSchema).and(
        type('unknown').describe('The name of the blueprint.'),
      ),
    }),
  )
  .output(GetBlueprintRunsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
