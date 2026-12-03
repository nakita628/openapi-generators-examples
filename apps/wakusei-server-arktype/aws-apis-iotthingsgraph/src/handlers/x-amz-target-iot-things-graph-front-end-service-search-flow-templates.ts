import { os } from '@orpc/server'
import { type } from 'arktype'
import { FlowTemplateFiltersSchema, SearchFlowTemplatesResponseSchema } from '../components'

export const postXAmzTargetIotThingsGraphFrontEndServiceSearchFlowTemplates = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=IotThingsGraphFrontEndService.SearchFlowTemplates',
    description: 'Searches for summary information about workflows.',
    deprecated: true,
    successDescription: 'Success',
  })
  .input(
    type({
      'maxResults?': type('string'),
      'nextToken?': type('string'),
      'filters?': type(FlowTemplateFiltersSchema).and(
        type('unknown').describe(
          'An array of objects that limit the result set. The only valid filter is <code>DEVICE_MODEL_ID</code>.',
        ),
      ),
    }),
  )
  .output(SearchFlowTemplatesResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
