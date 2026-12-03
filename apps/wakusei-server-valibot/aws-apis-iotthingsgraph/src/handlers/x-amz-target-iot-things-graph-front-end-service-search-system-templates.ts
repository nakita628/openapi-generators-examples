import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      maxResults: v.optional(v.string()),
      nextToken: v.optional(v.string()),
      filters: v.optional(
        v.intersect([
          SystemTemplateFiltersSchema,
          v.pipe(
            v.any(),
            v.description(
              'An array of filters that limit the result set. The only valid filter is <code>FLOW_TEMPLATE_ID</code>.',
            ),
          ),
        ]),
      ),
    }),
  )
  .output(SearchSystemTemplatesResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
