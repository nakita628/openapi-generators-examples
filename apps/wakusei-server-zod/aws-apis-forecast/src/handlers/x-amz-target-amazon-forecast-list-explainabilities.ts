import { os } from '@orpc/server'
import * as z from 'zod'
import { FiltersSchema, ListExplainabilitiesResponseSchema } from '../components'

export const postXAmzTargetAmazonForecastListExplainabilities = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AmazonForecast.ListExplainabilities',
    description:
      '<p>Returns a list of Explainability resources created using the <a>CreateExplainability</a> operation. This operation returns a summary for each Explainability. You can filter the list using an array of <a>Filter</a> objects.</p> <p>To retrieve the complete set of properties for a particular Explainability resource, use the ARN with the <a>DescribeExplainability</a> operation.</p>',
    successDescription: 'Success',
  })
  .input(
    z.object({
      MaxResults: z.string().exactOptional(),
      NextToken: z.string().exactOptional(),
      Filters: z
        .intersection(
          FiltersSchema,
          z
            .any()
            .meta({
              description:
                '<p>An array of filters. For each filter, provide a condition and a match statement. The condition is either <code>IS</code> or <code>IS_NOT</code>, which specifies whether to include or exclude the resources that match the statement from the list. The match statement consists of a key and a value.</p> <p> <b>Filter properties</b> </p> <ul> <li> <p> <code>Condition</code> - The condition to apply. Valid values are <code>IS</code> and <code>IS_NOT</code>.</p> </li> <li> <p> <code>Key</code> - The name of the parameter to filter on. Valid values are <code>ResourceArn</code> and <code>Status</code>.</p> </li> <li> <p> <code>Value</code> - The value to match.</p> </li> </ul>',
            }),
        )
        .exactOptional(),
    }),
  )
  .output(ListExplainabilitiesResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
