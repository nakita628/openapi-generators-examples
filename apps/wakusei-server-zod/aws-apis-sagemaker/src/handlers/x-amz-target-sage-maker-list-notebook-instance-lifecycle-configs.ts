import { os } from '@orpc/server'
import * as z from 'zod'
import {
  CreationTimeSchema,
  LastModifiedTimeSchema,
  ListNotebookInstanceLifecycleConfigsOutputSchema,
  NotebookInstanceLifecycleConfigNameContainsSchema,
  NotebookInstanceLifecycleConfigSortKeySchema,
  NotebookInstanceLifecycleConfigSortOrderSchema,
} from '../components'

export const postXAmzTargetSageMakerListNotebookInstanceLifecycleConfigs = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=SageMaker.ListNotebookInstanceLifecycleConfigs',
    description:
      'Lists notebook instance lifestyle configurations created with the <a href="https://docs.aws.amazon.com/sagemaker/latest/APIReference/API_CreateNotebookInstanceLifecycleConfig.html">CreateNotebookInstanceLifecycleConfig</a> API.',
    successDescription: 'Success',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })
