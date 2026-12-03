import { os } from '@orpc/server'
import * as z from 'zod'
import {
  FilterNameSchema,
  FilterValuesSchema,
  ListImageScanFindingAggregationsResponseSchema,
} from '../components'

export const postListImageScanFindingAggregations = os
  .route({
    method: 'POST',
    path: '/ListImageScanFindingAggregations',
    description:
      "<p>Returns a list of image scan aggregations for your account. You can filter by the type of key that Image Builder uses to group results. For example, if you want to get a list of findings by severity level for one of your pipelines, you might specify your pipeline with the <code>imagePipelineArn</code> filter. If you don't specify a filter, Image Builder returns an aggregation for your account.</p> <p>To streamline results, you can use the following filters in your request:</p> <ul> <li> <p> <code>accountId</code> </p> </li> <li> <p> <code>imageBuildVersionArn</code> </p> </li> <li> <p> <code>imagePipelineArn</code> </p> </li> <li> <p> <code>vulnerabilityId</code> </p> </li> </ul>",
    successDescription: 'Success',
  })
  .input(
    z.object({
      nextToken: z.string().exactOptional(),
      filter: z
        .object({
          name: z
            .intersection(
              FilterNameSchema,
              z
                .any()
                .meta({ description: 'The name of the filter. Filter names are case-sensitive.' }),
            )
            .exactOptional(),
          values: z
            .intersection(
              FilterValuesSchema,
              z.any().meta({ description: 'The filter values. Filter values are case-sensitive.' }),
            )
            .exactOptional(),
        })
        .meta({
          description:
            'A filter name and value pair that is used to return a more specific list of results from a list operation. Filters can be used to match a set of resources by specific criteria, such as tags, attributes, or IDs.',
        })
        .exactOptional(),
    }),
  )
  .output(ListImageScanFindingAggregationsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
