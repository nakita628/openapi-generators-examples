import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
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
      z.object({
        MaxResults: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
        SortBy: z
          .intersection(
            NotebookInstanceLifecycleConfigSortKeySchema,
            z
              .any()
              .meta({
                description: 'Sorts the list of results. The default is <code>CreationTime</code>.',
              }),
          )
          .exactOptional(),
        SortOrder: z
          .intersection(
            NotebookInstanceLifecycleConfigSortOrderSchema,
            z.any().meta({ description: 'The sort order for results.' }),
          )
          .exactOptional(),
        NameContains: z
          .intersection(
            NotebookInstanceLifecycleConfigNameContainsSchema,
            z
              .any()
              .meta({
                description:
                  'A string in the lifecycle configuration name. This filter returns only lifecycle configurations whose name contains the specified string.',
              }),
          )
          .exactOptional(),
        CreationTimeBefore: z
          .intersection(
            CreationTimeSchema,
            z
              .any()
              .meta({
                description:
                  'A filter that returns only lifecycle configurations that were created before the specified time (timestamp).',
              }),
          )
          .exactOptional(),
        CreationTimeAfter: z
          .intersection(
            CreationTimeSchema,
            z
              .any()
              .meta({
                description:
                  'A filter that returns only lifecycle configurations that were created after the specified time (timestamp).',
              }),
          )
          .exactOptional(),
        LastModifiedTimeBefore: z
          .intersection(
            LastModifiedTimeSchema,
            z
              .any()
              .meta({
                description:
                  'A filter that returns only lifecycle configurations that were modified before the specified time (timestamp).',
              }),
          )
          .exactOptional(),
        LastModifiedTimeAfter: z
          .intersection(
            LastModifiedTimeSchema,
            z
              .any()
              .meta({
                description:
                  'A filter that returns only lifecycle configurations that were modified after the specified time (timestamp).',
              }),
          )
          .exactOptional(),
      }),
    )
    .output(ListNotebookInstanceLifecycleConfigsOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
