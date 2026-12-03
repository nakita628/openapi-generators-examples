import { os } from '@orpc/server'
import * as v from 'valibot'
import {
  ListContextsResponseSchema,
  SortContextsBySchema,
  SortOrderSchema,
  SourceUriSchema,
  String256Schema,
  TimestampSchema,
} from '../components'

export const postXAmzTargetSageMakerListContexts = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=SageMaker.ListContexts',
    description: 'Lists the contexts in your account and their properties.',
    successDescription: 'Success',
  })
  .input(
    v.object({
      MaxResults: v.optional(v.string()),
      NextToken: v.optional(v.string()),
      SourceUri: v.optional(
        v.intersect([
          SourceUriSchema,
          v.pipe(
            v.any(),
            v.description('A filter that returns only contexts with the specified source URI.'),
          ),
        ]),
      ),
      ContextType: v.optional(
        v.intersect([
          String256Schema,
          v.pipe(
            v.any(),
            v.description('A filter that returns only contexts of the specified type.'),
          ),
        ]),
      ),
      CreatedAfter: v.optional(
        v.intersect([
          TimestampSchema,
          v.pipe(
            v.any(),
            v.description(
              'A filter that returns only contexts created on or after the specified time.',
            ),
          ),
        ]),
      ),
      CreatedBefore: v.optional(
        v.intersect([
          TimestampSchema,
          v.pipe(
            v.any(),
            v.description(
              'A filter that returns only contexts created on or before the specified time.',
            ),
          ),
        ]),
      ),
      SortBy: v.optional(
        v.intersect([
          SortContextsBySchema,
          v.pipe(
            v.any(),
            v.description(
              'The property used to sort results. The default value is <code>CreationTime</code>.',
            ),
          ),
        ]),
      ),
      SortOrder: v.optional(
        v.intersect([
          SortOrderSchema,
          v.pipe(
            v.any(),
            v.description('The sort order. The default value is <code>Descending</code>.'),
          ),
        ]),
      ),
    }),
  )
  .output(ListContextsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
