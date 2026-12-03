import { os } from '@orpc/server'
import { type } from 'arktype'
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
    type({
      'limit?': type('string'),
      'marker?': type('string'),
      pipelineId: type(IdSchema).and(type('unknown').describe('The ID of the pipeline.')),
      'query?': type(QuerySchema).and(
        type('unknown').describe(
          'The query that defines the objects to be returned. The <code>Query</code> object can contain a maximum of ten selectors. The conditions in the query are limited to top-level String fields in the object. These filters can be applied to components, instances, and attempts.',
        ),
      ),
      sphere: type(StringSchema).and(
        type('unknown').describe(
          'Indicates whether the query applies to components or instances. The possible values are: <code>COMPONENT</code>, <code>INSTANCE</code>, and <code>ATTEMPT</code>.',
        ),
      ),
    }),
  )
  .output(QueryObjectsOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
