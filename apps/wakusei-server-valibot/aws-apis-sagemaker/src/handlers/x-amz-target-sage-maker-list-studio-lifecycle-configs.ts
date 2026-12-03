import { os } from '@orpc/server'
import * as v from 'valibot'
import {
  ListStudioLifecycleConfigsResponseSchema,
  SortOrderSchema,
  StudioLifecycleConfigAppTypeSchema,
  StudioLifecycleConfigNameSchema,
  StudioLifecycleConfigSortKeySchema,
  TimestampSchema,
} from '../components'

export const postXAmzTargetSageMakerListStudioLifecycleConfigs = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=SageMaker.ListStudioLifecycleConfigs',
    description: 'Lists the Studio Lifecycle Configurations in your Amazon Web Services Account.',
    successDescription: 'Success',
  })
  .input(
    v.object({
      MaxResults: v.optional(v.string()),
      NextToken: v.optional(v.string()),
      NameContains: v.optional(
        v.intersect([
          StudioLifecycleConfigNameSchema,
          v.pipe(
            v.any(),
            v.description(
              'A string in the Lifecycle Configuration name. This filter returns only Lifecycle Configurations whose name contains the specified string.',
            ),
          ),
        ]),
      ),
      AppTypeEquals: v.optional(
        v.intersect([
          StudioLifecycleConfigAppTypeSchema,
          v.pipe(
            v.any(),
            v.description(
              'A parameter to search for the App Type to which the Lifecycle Configuration is attached.',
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
              'A filter that returns only Lifecycle Configurations created on or before the specified time.',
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
              'A filter that returns only Lifecycle Configurations created on or after the specified time.',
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
              'A filter that returns only Lifecycle Configurations modified before the specified time.',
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
              'A filter that returns only Lifecycle Configurations modified after the specified time.',
            ),
          ),
        ]),
      ),
      SortBy: v.optional(
        v.intersect([
          StudioLifecycleConfigSortKeySchema,
          v.pipe(
            v.any(),
            v.description('The property used to sort results. The default value is CreationTime.'),
          ),
        ]),
      ),
      SortOrder: v.optional(
        v.intersect([
          SortOrderSchema,
          v.pipe(v.any(), v.description('The sort order. The default value is Descending.')),
        ]),
      ),
    }),
  )
  .output(ListStudioLifecycleConfigsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
