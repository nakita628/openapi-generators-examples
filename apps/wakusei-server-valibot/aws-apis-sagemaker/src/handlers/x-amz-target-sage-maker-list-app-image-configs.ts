import { os } from '@orpc/server'
import * as v from 'valibot'
import {
  AppImageConfigNameSchema,
  AppImageConfigSortKeySchema,
  ListAppImageConfigsResponseSchema,
  SortOrderSchema,
  TimestampSchema,
} from '../components'

export const postXAmzTargetSageMakerListAppImageConfigs = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=SageMaker.ListAppImageConfigs',
    description:
      'Lists the AppImageConfigs in your account and their properties. The list can be filtered by creation time or modified time, and whether the AppImageConfig name contains a specified string.',
    successDescription: 'Success',
  })
  .input(
    v.object({
      MaxResults: v.optional(v.string()),
      NextToken: v.optional(v.string()),
      NameContains: v.optional(
        v.intersect([
          AppImageConfigNameSchema,
          v.pipe(
            v.any(),
            v.description(
              'A filter that returns only AppImageConfigs whose name contains the specified string.',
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
              'A filter that returns only AppImageConfigs created on or before the specified time.',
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
              'A filter that returns only AppImageConfigs created on or after the specified time.',
            ),
          ),
        ]),
      ),
      ModifiedTimeBefore: v.optional(
        v.intersect([
          TimestampSchema,
          v.pipe(
            v.any(),
            v.description(
              'A filter that returns only AppImageConfigs modified on or before the specified time.',
            ),
          ),
        ]),
      ),
      ModifiedTimeAfter: v.optional(
        v.intersect([
          TimestampSchema,
          v.pipe(
            v.any(),
            v.description(
              'A filter that returns only AppImageConfigs modified on or after the specified time.',
            ),
          ),
        ]),
      ),
      SortBy: v.optional(
        v.intersect([
          AppImageConfigSortKeySchema,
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
  .output(ListAppImageConfigsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
