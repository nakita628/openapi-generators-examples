import { os } from '@orpc/server'
import * as v from 'valibot'
import {
  EndpointNameContainsSchema,
  EndpointSortKeySchema,
  EndpointStatusSchema,
  ListEndpointsOutputSchema,
  OrderKeySchema,
  TimestampSchema,
} from '../components'

export const postXAmzTargetSageMakerListEndpoints = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=SageMaker.ListEndpoints',
    description: 'Lists endpoints.',
    successDescription: 'Success',
  })
  .input(
    v.object({
      MaxResults: v.optional(v.string()),
      NextToken: v.optional(v.string()),
      SortBy: v.optional(
        v.intersect([
          EndpointSortKeySchema,
          v.pipe(
            v.any(),
            v.description('Sorts the list of results. The default is <code>CreationTime</code>.'),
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
          EndpointNameContainsSchema,
          v.pipe(
            v.any(),
            v.description(
              'A string in endpoint names. This filter returns only endpoints whose name contains the specified string.',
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
              'A filter that returns only endpoints that were created before the specified time (timestamp).',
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
              'A filter that returns only endpoints with a creation time greater than or equal to the specified time (timestamp).',
            ),
          ),
        ]),
      ),
      LastModifiedTimeBefore: v.optional(
        v.intersect([
          TimestampSchema,
          v.pipe(
            v.any(),
            v.description(
              ' A filter that returns only endpoints that were modified before the specified timestamp. ',
            ),
          ),
        ]),
      ),
      LastModifiedTimeAfter: v.optional(
        v.intersect([
          TimestampSchema,
          v.pipe(
            v.any(),
            v.description(
              ' A filter that returns only endpoints that were modified after the specified timestamp. ',
            ),
          ),
        ]),
      ),
      StatusEquals: v.optional(
        v.intersect([
          EndpointStatusSchema,
          v.pipe(
            v.any(),
            v.description(' A filter that returns only endpoints with the specified status.'),
          ),
        ]),
      ),
    }),
  )
  .output(ListEndpointsOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
