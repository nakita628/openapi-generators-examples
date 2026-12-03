import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      maxResults: v.optional(v.string()),
      nextToken: v.optional(v.string()),
      filters: v.optional(
        v.intersect([
          FlowTemplateFiltersSchema,
          v.pipe(
            v.any(),
            v.description(
              'An array of objects that limit the result set. The only valid filter is <code>DEVICE_MODEL_ID</code>.',
            ),
          ),
        ]),
      ),
    }),
  )
  .output(SearchFlowTemplatesResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
