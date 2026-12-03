import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import {
  ListStudioLifecycleConfigsResponseSchema,
  SortOrderSchema,
  StudioLifecycleConfigAppTypeSchema,
  StudioLifecycleConfigNameSchema,
  StudioLifecycleConfigSortKeySchema,
  TimestampSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetSageMakerListStudioLifecycleConfigsRouter = t.router({
  postXAmzTargetSageMakerListStudioLifecycleConfigs: t.procedure
    .input(
      v.partial(
        v.object({
          MaxResults: v.string(),
          NextToken: v.string(),
          NameContains: v.intersect([
            StudioLifecycleConfigNameSchema,
            v.pipe(
              v.any(),
              v.description(
                'A string in the Lifecycle Configuration name. This filter returns only Lifecycle Configurations whose name contains the specified string.',
              ),
            ),
          ]),
          AppTypeEquals: v.intersect([
            StudioLifecycleConfigAppTypeSchema,
            v.pipe(
              v.any(),
              v.description(
                'A parameter to search for the App Type to which the Lifecycle Configuration is attached.',
              ),
            ),
          ]),
          CreationTimeBefore: v.intersect([
            TimestampSchema,
            v.pipe(
              v.any(),
              v.description(
                'A filter that returns only Lifecycle Configurations created on or before the specified time.',
              ),
            ),
          ]),
          CreationTimeAfter: v.intersect([
            TimestampSchema,
            v.pipe(
              v.any(),
              v.description(
                'A filter that returns only Lifecycle Configurations created on or after the specified time.',
              ),
            ),
          ]),
          ModifiedTimeBefore: v.intersect([
            TimestampSchema,
            v.pipe(
              v.any(),
              v.description(
                'A filter that returns only Lifecycle Configurations modified before the specified time.',
              ),
            ),
          ]),
          ModifiedTimeAfter: v.intersect([
            TimestampSchema,
            v.pipe(
              v.any(),
              v.description(
                'A filter that returns only Lifecycle Configurations modified after the specified time.',
              ),
            ),
          ]),
          SortBy: v.intersect([
            StudioLifecycleConfigSortKeySchema,
            v.pipe(
              v.any(),
              v.description(
                'The property used to sort results. The default value is CreationTime.',
              ),
            ),
          ]),
          SortOrder: v.intersect([
            SortOrderSchema,
            v.pipe(v.any(), v.description('The sort order. The default value is Descending.')),
          ]),
        }),
      ),
    )
    .output(ListStudioLifecycleConfigsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
