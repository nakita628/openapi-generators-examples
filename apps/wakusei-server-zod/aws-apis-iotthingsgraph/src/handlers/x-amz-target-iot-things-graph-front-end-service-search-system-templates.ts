import { os } from '@orpc/server'
import * as z from 'zod'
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
    z.object({
      maxResults: z.string().exactOptional(),
      nextToken: z.string().exactOptional(),
      filters: z
        .intersection(
          SystemTemplateFiltersSchema,
          z
            .any()
            .meta({
              description:
                'An array of filters that limit the result set. The only valid filter is <code>FLOW_TEMPLATE_ID</code>.',
            }),
        )
        .exactOptional(),
    }),
  )
  .output(SearchSystemTemplatesResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
