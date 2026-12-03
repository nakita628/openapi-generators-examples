import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import {
  AppImageConfigNameSchema,
  AppImageConfigSortKeySchema,
  ListAppImageConfigsResponseSchema,
  SortOrderSchema,
  TimestampSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetSageMakerListAppImageConfigsRouter = t.router({
  postXAmzTargetSageMakerListAppImageConfigs: t.procedure
    .input(
      v.partial(
        v.object({
          MaxResults: v.string(),
          NextToken: v.string(),
          NameContains: v.intersect([
            AppImageConfigNameSchema,
            v.pipe(
              v.any(),
              v.description(
                'A filter that returns only AppImageConfigs whose name contains the specified string.',
              ),
            ),
          ]),
          CreationTimeBefore: v.intersect([
            TimestampSchema,
            v.pipe(
              v.any(),
              v.description(
                'A filter that returns only AppImageConfigs created on or before the specified time.',
              ),
            ),
          ]),
          CreationTimeAfter: v.intersect([
            TimestampSchema,
            v.pipe(
              v.any(),
              v.description(
                'A filter that returns only AppImageConfigs created on or after the specified time.',
              ),
            ),
          ]),
          ModifiedTimeBefore: v.intersect([
            TimestampSchema,
            v.pipe(
              v.any(),
              v.description(
                'A filter that returns only AppImageConfigs modified on or before the specified time.',
              ),
            ),
          ]),
          ModifiedTimeAfter: v.intersect([
            TimestampSchema,
            v.pipe(
              v.any(),
              v.description(
                'A filter that returns only AppImageConfigs modified on or after the specified time.',
              ),
            ),
          ]),
          SortBy: v.intersect([
            AppImageConfigSortKeySchema,
            v.pipe(
              v.any(),
              v.description(
                'The property used to sort results. The default value is <code>CreationTime</code>.',
              ),
            ),
          ]),
          SortOrder: v.intersect([
            SortOrderSchema,
            v.pipe(
              v.any(),
              v.description('The sort order. The default value is <code>Descending</code>.'),
            ),
          ]),
        }),
      ),
    )
    .output(ListAppImageConfigsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
