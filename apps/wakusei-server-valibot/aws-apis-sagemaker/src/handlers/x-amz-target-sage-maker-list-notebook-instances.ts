import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      MaxResults: v.optional(v.string()),
      NextToken: v.optional(v.string()),
      SortBy: v.optional(
        v.intersect([
          NotebookInstanceSortKeySchema,
          v.pipe(
            v.any(),
            v.description('The field to sort results by. The default is <code>Name</code>.'),
          ),
        ]),
      ),
      SortOrder: v.optional(
        v.intersect([
          NotebookInstanceSortOrderSchema,
          v.pipe(v.any(), v.description('The sort order for results. ')),
        ]),
      ),
      NameContains: v.optional(
        v.intersect([
          NotebookInstanceNameContainsSchema,
          v.pipe(
            v.any(),
            v.description(
              "A string in the notebook instances' name. This filter returns only notebook instances whose name contains the specified string.",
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
              'A filter that returns only notebook instances that were created before the specified time (timestamp). ',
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
              'A filter that returns only notebook instances that were created after the specified time (timestamp).',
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
              'A filter that returns only notebook instances that were modified before the specified time (timestamp).',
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
              'A filter that returns only notebook instances that were modified after the specified time (timestamp).',
            ),
          ),
        ]),
      ),
      StatusEquals: v.optional(
        v.intersect([
          NotebookInstanceStatusSchema,
          v.pipe(
            v.any(),
            v.description(
              'A filter that returns only notebook instances with the specified status.',
            ),
          ),
        ]),
      ),
      NotebookInstanceLifecycleConfigNameContains: v.optional(
        v.intersect([
          NotebookInstanceLifecycleConfigNameSchema,
          v.pipe(
            v.any(),
            v.description(
              'A string in the name of a notebook instances lifecycle configuration associated with this notebook instance. This filter returns only notebook instances associated with a lifecycle configuration with a name that contains the specified string.',
            ),
          ),
        ]),
      ),
      DefaultCodeRepositoryContains: v.optional(
        v.intersect([
          CodeRepositoryContainsSchema,
          v.pipe(
            v.any(),
            v.description(
              'A string in the name or URL of a Git repository associated with this notebook instance. This filter returns only notebook instances associated with a git repository with a name that contains the specified string.',
            ),
          ),
        ]),
      ),
      AdditionalCodeRepositoryEquals: v.optional(
        v.intersect([
          CodeRepositoryNameOrUrlSchema,
          v.pipe(
            v.any(),
            v.description(
              'A filter that returns only notebook instances with associated with the specified git repository.',
            ),
          ),
        ]),
      ),
    }),
  )
  .output(ListNotebookInstancesOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
