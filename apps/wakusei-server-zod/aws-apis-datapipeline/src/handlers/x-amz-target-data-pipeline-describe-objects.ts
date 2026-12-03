import { os } from '@orpc/server'
import * as z from 'zod'
import { BooleanSchema, DescribeObjectsOutputSchema, IdListSchema, IdSchema } from '../components'

export const postXAmzTargetDataPipelineDescribeObjects = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=DataPipeline.DescribeObjects',
    description:
      'Gets the object definitions for a set of objects associated with the pipeline. Object definitions are composed of a set of fields that define the properties of the object.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      marker: z.string().exactOptional(),
      pipelineId: z.intersection(
        IdSchema,
        z
          .any()
          .meta({ description: 'The ID of the pipeline that contains the object definitions.' }),
      ),
      objectIds: z.intersection(
        IdListSchema,
        z
          .any()
          .meta({
            description:
              'The IDs of the pipeline objects that contain the definitions to be described. You can pass as many as 25 identifiers in a single call to <code>DescribeObjects</code>.',
          }),
      ),
      evaluateExpressions: z
        .intersection(
          BooleanSchema,
          z
            .any()
            .meta({
              description:
                'Indicates whether any expressions in the object should be evaluated when the object descriptions are returned.',
            }),
        )
        .exactOptional(),
    }),
  )
  .output(DescribeObjectsOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
