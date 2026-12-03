import { os } from '@orpc/server'
import * as z from 'zod'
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
    z.object({
      maxResults: z.string().exactOptional(),
      nextToken: z.string().exactOptional(),
      filters: z
        .intersection(
          FlowTemplateFiltersSchema,
          z
            .any()
            .meta({
              description:
                'An array of objects that limit the result set. The only valid filter is <code>DEVICE_MODEL_ID</code>.',
            }),
        )
        .exactOptional(),
    }),
  )
  .output(SearchFlowTemplatesResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
