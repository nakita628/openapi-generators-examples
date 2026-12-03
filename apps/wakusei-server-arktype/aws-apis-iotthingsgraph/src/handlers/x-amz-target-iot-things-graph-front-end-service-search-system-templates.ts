import { os } from '@orpc/server'
import { type } from 'arktype'
import { SearchSystemTemplatesResponseSchema, SystemTemplateFiltersSchema } from '../components'

export const postXAmzTargetIotThingsGraphFrontEndServiceSearchSystemTemplates = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=IotThingsGraphFrontEndService.SearchSystemTemplates',
    description:
      "Searches for summary information about systems in the user's account. You can filter by the ID of a workflow to return only systems that use the specified workflow.",
    deprecated: true,
    successDescription: 'Success',
  })
  .input(
    type({
      'maxResults?': type('string'),
      'nextToken?': type('string'),
      'filters?': type(SystemTemplateFiltersSchema).and(
        type('unknown').describe(
          'An array of filters that limit the result set. The only valid filter is <code>FLOW_TEMPLATE_ID</code>.',
        ),
      ),
    }),
  )
  .output(SearchSystemTemplatesResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
