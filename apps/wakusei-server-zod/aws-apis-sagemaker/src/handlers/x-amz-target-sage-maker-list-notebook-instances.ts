import { os } from '@orpc/server'
import * as z from 'zod'
import {
  CodeRepositoryContainsSchema,
  CodeRepositoryNameOrUrlSchema,
  CreationTimeSchema,
  LastModifiedTimeSchema,
  ListNotebookInstancesOutputSchema,
  NotebookInstanceLifecycleConfigNameSchema,
  NotebookInstanceNameContainsSchema,
  NotebookInstanceSortKeySchema,
  NotebookInstanceSortOrderSchema,
  NotebookInstanceStatusSchema,
} from '../components'

export const postXAmzTargetSageMakerListNotebookInstances = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=SageMaker.ListNotebookInstances',
    description:
      "Returns a list of the SageMaker notebook instances in the requester's account in an Amazon Web Services Region. ",
    successDescription: 'Success',
  })
  .input(
    z.object({
      MaxResults: z.string().exactOptional(),
      NextToken: z.string().exactOptional(),
      SortBy: z
        .intersection(
          NotebookInstanceSortKeySchema,
          z
            .any()
            .meta({
              description: 'The field to sort results by. The default is <code>Name</code>.',
            }),
        )
        .exactOptional(),
      SortOrder: z
        .intersection(
          NotebookInstanceSortOrderSchema,
          z.any().meta({ description: 'The sort order for results. ' }),
        )
        .exactOptional(),
      NameContains: z
        .intersection(
          NotebookInstanceNameContainsSchema,
          z
            .any()
            .meta({
              description:
                "A string in the notebook instances' name. This filter returns only notebook instances whose name contains the specified string.",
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
                'A filter that returns only notebook instances that were created before the specified time (timestamp). ',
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
                'A filter that returns only notebook instances that were created after the specified time (timestamp).',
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
                'A filter that returns only notebook instances that were modified before the specified time (timestamp).',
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
                'A filter that returns only notebook instances that were modified after the specified time (timestamp).',
            }),
        )
        .exactOptional(),
      StatusEquals: z
        .intersection(
          NotebookInstanceStatusSchema,
          z
            .any()
            .meta({
              description:
                'A filter that returns only notebook instances with the specified status.',
            }),
        )
        .exactOptional(),
      NotebookInstanceLifecycleConfigNameContains: z
        .intersection(
          NotebookInstanceLifecycleConfigNameSchema,
          z
            .any()
            .meta({
              description:
                'A string in the name of a notebook instances lifecycle configuration associated with this notebook instance. This filter returns only notebook instances associated with a lifecycle configuration with a name that contains the specified string.',
            }),
        )
        .exactOptional(),
      DefaultCodeRepositoryContains: z
        .intersection(
          CodeRepositoryContainsSchema,
          z
            .any()
            .meta({
              description:
                'A string in the name or URL of a Git repository associated with this notebook instance. This filter returns only notebook instances associated with a git repository with a name that contains the specified string.',
            }),
        )
        .exactOptional(),
      AdditionalCodeRepositoryEquals: z
        .intersection(
          CodeRepositoryNameOrUrlSchema,
          z
            .any()
            .meta({
              description:
                'A filter that returns only notebook instances with associated with the specified git repository.',
            }),
        )
        .exactOptional(),
    }),
  )
  .output(ListNotebookInstancesOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
