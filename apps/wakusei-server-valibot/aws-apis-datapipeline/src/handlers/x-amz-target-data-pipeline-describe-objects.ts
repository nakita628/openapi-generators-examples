import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      marker: v.optional(v.string()),
      pipelineId: v.intersect([
        IdSchema,
        v.pipe(
          v.any(),
          v.description('The ID of the pipeline that contains the object definitions.'),
        ),
      ]),
      objectIds: v.intersect([
        IdListSchema,
        v.pipe(
          v.any(),
          v.description(
            'The IDs of the pipeline objects that contain the definitions to be described. You can pass as many as 25 identifiers in a single call to <code>DescribeObjects</code>.',
          ),
        ),
      ]),
      evaluateExpressions: v.optional(
        v.intersect([
          BooleanSchema,
          v.pipe(
            v.any(),
            v.description(
              'Indicates whether any expressions in the object should be evaluated when the object descriptions are returned.',
            ),
          ),
        ]),
      ),
    }),
  )
  .output(DescribeObjectsOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
