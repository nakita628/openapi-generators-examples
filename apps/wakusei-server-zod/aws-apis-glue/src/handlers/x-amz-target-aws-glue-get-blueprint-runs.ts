import { os } from '@orpc/server'
import * as z from 'zod'
import { GetBlueprintRunsResponseSchema, NameStringSchema } from '../components'

export const postXAmzTargetAWSGlueGetBlueprintRuns = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AWSGlue.GetBlueprintRuns',
    description: 'Retrieves the details of blueprint runs for a specified blueprint.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      MaxResults: z.string().exactOptional(),
      NextToken: z.string().exactOptional(),
      BlueprintName: z.intersection(
        NameStringSchema,
        z.any().meta({ description: 'The name of the blueprint.' }),
      ),
    }),
  )
  .output(GetBlueprintRunsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
