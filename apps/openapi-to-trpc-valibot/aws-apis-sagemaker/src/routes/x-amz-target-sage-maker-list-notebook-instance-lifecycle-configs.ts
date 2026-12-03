import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import {
  CreationTimeSchema,
  LastModifiedTimeSchema,
  ListNotebookInstanceLifecycleConfigsOutputSchema,
  NotebookInstanceLifecycleConfigNameContainsSchema,
  NotebookInstanceLifecycleConfigSortKeySchema,
  NotebookInstanceLifecycleConfigSortOrderSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetSageMakerListNotebookInstanceLifecycleConfigsRouter = t.router({
  postXAmzTargetSageMakerListNotebookInstanceLifecycleConfigs: t.procedure
    .input(
      v.partial(
        v.object({
          MaxResults: v.string(),
          NextToken: v.string(),
          SortBy: v.intersect([
            NotebookInstanceLifecycleConfigSortKeySchema,
            v.pipe(
              v.any(),
              v.description('Sorts the list of results. The default is <code>CreationTime</code>.'),
            ),
          ]),
          SortOrder: v.intersect([
            NotebookInstanceLifecycleConfigSortOrderSchema,
            v.pipe(v.any(), v.description('The sort order for results.')),
          ]),
          NameContains: v.intersect([
            NotebookInstanceLifecycleConfigNameContainsSchema,
            v.pipe(
              v.any(),
              v.description(
                'A string in the lifecycle configuration name. This filter returns only lifecycle configurations whose name contains the specified string.',
              ),
            ),
          ]),
          CreationTimeBefore: v.intersect([
            CreationTimeSchema,
            v.pipe(
              v.any(),
              v.description(
                'A filter that returns only lifecycle configurations that were created before the specified time (timestamp).',
              ),
            ),
          ]),
          CreationTimeAfter: v.intersect([
            CreationTimeSchema,
            v.pipe(
              v.any(),
              v.description(
                'A filter that returns only lifecycle configurations that were created after the specified time (timestamp).',
              ),
            ),
          ]),
          LastModifiedTimeBefore: v.intersect([
            LastModifiedTimeSchema,
            v.pipe(
              v.any(),
              v.description(
                'A filter that returns only lifecycle configurations that were modified before the specified time (timestamp).',
              ),
            ),
          ]),
          LastModifiedTimeAfter: v.intersect([
            LastModifiedTimeSchema,
            v.pipe(
              v.any(),
              v.description(
                'A filter that returns only lifecycle configurations that were modified after the specified time (timestamp).',
              ),
            ),
          ]),
        }),
      ),
    )
    .output(ListNotebookInstanceLifecycleConfigsOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
