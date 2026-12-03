import { os } from '@orpc/server'
import * as v from 'valibot'
import { GetBlueprintRunsResponseSchema, NameStringSchema } from '../components'

export const postXAmzTargetAWSGlueGetBlueprintRuns = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AWSGlue.GetBlueprintRuns',
    description: 'Retrieves the details of blueprint runs for a specified blueprint.',
    successDescription: 'Success',
  })
  .input(
    v.object({
      MaxResults: v.optional(v.string()),
      NextToken: v.optional(v.string()),
      BlueprintName: v.intersect([
        NameStringSchema,
        v.pipe(v.any(), v.description('The name of the blueprint.')),
      ]),
    }),
  )
  .output(GetBlueprintRunsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
