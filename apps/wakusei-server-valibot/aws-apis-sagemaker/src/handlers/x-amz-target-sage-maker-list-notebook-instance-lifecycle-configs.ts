import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      MaxResults: v.optional(v.string()),
      NextToken: v.optional(v.string()),
      SortBy: v.optional(
        v.intersect([
          NotebookInstanceLifecycleConfigSortKeySchema,
          v.pipe(
            v.any(),
            v.description('Sorts the list of results. The default is <code>CreationTime</code>.'),
          ),
        ]),
      ),
      SortOrder: v.optional(
        v.intersect([
          NotebookInstanceLifecycleConfigSortOrderSchema,
          v.pipe(v.any(), v.description('The sort order for results.')),
        ]),
      ),
      NameContains: v.optional(
        v.intersect([
          NotebookInstanceLifecycleConfigNameContainsSchema,
          v.pipe(
            v.any(),
            v.description(
              'A string in the lifecycle configuration name. This filter returns only lifecycle configurations whose name contains the specified string.',
            ),
          ),
        ]),
      ),
      CreationTimeBefore: v.optional(
        v.intersect([
          CreationTimeSchema,
          v.pipe(
            v.any(),
            v.description(
              'A filter that returns only lifecycle configurations that were created before the specified time (timestamp).',
            ),
          ),
        ]),
      ),
      CreationTimeAfter: v.optional(
        v.intersect([
          CreationTimeSchema,
          v.pipe(
            v.any(),
            v.description(
              'A filter that returns only lifecycle configurations that were created after the specified time (timestamp).',
            ),
          ),
        ]),
      ),
      LastModifiedTimeBefore: v.optional(
        v.intersect([
          LastModifiedTimeSchema,
          v.pipe(
            v.any(),
            v.description(
              'A filter that returns only lifecycle configurations that were modified before the specified time (timestamp).',
            ),
          ),
        ]),
      ),
      LastModifiedTimeAfter: v.optional(
        v.intersect([
          LastModifiedTimeSchema,
          v.pipe(
            v.any(),
            v.description(
              'A filter that returns only lifecycle configurations that were modified after the specified time (timestamp).',
            ),
          ),
        ]),
      ),
    }),
  )
  .output(ListNotebookInstanceLifecycleConfigsOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
