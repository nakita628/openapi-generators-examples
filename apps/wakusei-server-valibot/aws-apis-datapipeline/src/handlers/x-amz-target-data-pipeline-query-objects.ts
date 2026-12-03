import { os } from '@orpc/server'
import * as v from 'valibot'
import { IdSchema, QueryObjectsOutputSchema, QuerySchema, StringSchema } from '../components'

export const postXAmzTargetDataPipelineQueryObjects = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=DataPipeline.QueryObjects',
    description:
      'Queries the specified pipeline for the names of objects that match the specified set of conditions.',
    successDescription: 'Success',
  })
  .input(
    v.object({
      limit: v.optional(v.string()),
      marker: v.optional(v.string()),
      pipelineId: v.intersect([
        IdSchema,
        v.pipe(v.any(), v.description('The ID of the pipeline.')),
      ]),
      query: v.optional(
        v.intersect([
          QuerySchema,
          v.pipe(
            v.any(),
            v.description(
              'The query that defines the objects to be returned. The <code>Query</code> object can contain a maximum of ten selectors. The conditions in the query are limited to top-level String fields in the object. These filters can be applied to components, instances, and attempts.',
            ),
          ),
        ]),
      ),
      sphere: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'Indicates whether the query applies to components or instances. The possible values are: <code>COMPONENT</code>, <code>INSTANCE</code>, and <code>ATTEMPT</code>.',
          ),
        ),
      ]),
    }),
  )
  .output(QueryObjectsOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
