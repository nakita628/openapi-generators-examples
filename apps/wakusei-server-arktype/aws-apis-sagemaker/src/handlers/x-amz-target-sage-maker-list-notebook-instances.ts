import { os } from '@orpc/server'
import { type } from 'arktype'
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
    type({
      'MaxResults?': type('string'),
      'NextToken?': type('string'),
      'SortBy?': type(NotebookInstanceSortKeySchema).and(
        type('unknown').describe('The field to sort results by. The default is <code>Name</code>.'),
      ),
      'SortOrder?': type(NotebookInstanceSortOrderSchema).and(
        type('unknown').describe('The sort order for results. '),
      ),
      'NameContains?': type(NotebookInstanceNameContainsSchema).and(
        type('unknown').describe(
          "A string in the notebook instances' name. This filter returns only notebook instances whose name contains the specified string.",
        ),
      ),
      'CreationTimeBefore?': type(CreationTimeSchema).and(
        type('unknown').describe(
          'A filter that returns only notebook instances that were created before the specified time (timestamp). ',
        ),
      ),
      'CreationTimeAfter?': type(CreationTimeSchema).and(
        type('unknown').describe(
          'A filter that returns only notebook instances that were created after the specified time (timestamp).',
        ),
      ),
      'LastModifiedTimeBefore?': type(LastModifiedTimeSchema).and(
        type('unknown').describe(
          'A filter that returns only notebook instances that were modified before the specified time (timestamp).',
        ),
      ),
      'LastModifiedTimeAfter?': type(LastModifiedTimeSchema).and(
        type('unknown').describe(
          'A filter that returns only notebook instances that were modified after the specified time (timestamp).',
        ),
      ),
      'StatusEquals?': type(NotebookInstanceStatusSchema).and(
        type('unknown').describe(
          'A filter that returns only notebook instances with the specified status.',
        ),
      ),
      'NotebookInstanceLifecycleConfigNameContains?': type(
        NotebookInstanceLifecycleConfigNameSchema,
      ).and(
        type('unknown').describe(
          'A string in the name of a notebook instances lifecycle configuration associated with this notebook instance. This filter returns only notebook instances associated with a lifecycle configuration with a name that contains the specified string.',
        ),
      ),
      'DefaultCodeRepositoryContains?': type(CodeRepositoryContainsSchema).and(
        type('unknown').describe(
          'A string in the name or URL of a Git repository associated with this notebook instance. This filter returns only notebook instances associated with a git repository with a name that contains the specified string.',
        ),
      ),
      'AdditionalCodeRepositoryEquals?': type(CodeRepositoryNameOrUrlSchema).and(
        type('unknown').describe(
          'A filter that returns only notebook instances with associated with the specified git repository.',
        ),
      ),
    }),
  )
  .output(ListNotebookInstancesOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
