import { os } from '@orpc/server'
import * as v from 'valibot'
import {
  EndpointConfigNameContainsSchema,
  EndpointConfigSortKeySchema,
  ListEndpointConfigsOutputSchema,
  OrderKeySchema,
  TimestampSchema,
} from '../components'

export const postXAmzTargetSageMakerListEndpointConfigs = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=SageMaker.ListEndpointConfigs',
    description: 'Lists endpoint configurations.',
    successDescription: 'Success',
  })
  .input(
    v.object({
      MaxResults: v.optional(v.string()),
      NextToken: v.optional(v.string()),
      SortBy: v.optional(
        v.intersect([
          EndpointConfigSortKeySchema,
          v.pipe(
            v.any(),
            v.description(
              'The field to sort results by. The default is <code>CreationTime</code>.',
            ),
          ),
        ]),
      ),
      SortOrder: v.optional(
        v.intersect([
          OrderKeySchema,
          v.pipe(
            v.any(),
            v.description('The sort order for results. The default is <code>Descending</code>.'),
          ),
        ]),
      ),
      NameContains: v.optional(
        v.intersect([
          EndpointConfigNameContainsSchema,
          v.pipe(
            v.any(),
            v.description(
              'A string in the endpoint configuration name. This filter returns only endpoint configurations whose name contains the specified string. ',
            ),
          ),
        ]),
      ),
      CreationTimeBefore: v.optional(
        v.intersect([
          TimestampSchema,
          v.pipe(
            v.any(),
            v.description(
              'A filter that returns only endpoint configurations created before the specified time (timestamp).',
            ),
          ),
        ]),
      ),
      CreationTimeAfter: v.optional(
        v.intersect([
          TimestampSchema,
          v.pipe(
            v.any(),
            v.description(
              'A filter that returns only endpoint configurations with a creation time greater than or equal to the specified time (timestamp).',
            ),
          ),
        ]),
      ),
    }),
  )
  .output(ListEndpointConfigsOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
