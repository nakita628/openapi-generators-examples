import { initTRPC, TRPCError } from '@trpc/server'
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

const t = initTRPC.create()

export const XAmzTargetSageMakerListNotebookInstancesRouter = t.router({
  postXAmzTargetSageMakerListNotebookInstances: t.procedure
    .input(
      v.partial(
        v.object({
          MaxResults: v.string(),
          NextToken: v.string(),
          SortBy: v.intersect([
            NotebookInstanceSortKeySchema,
            v.pipe(
              v.any(),
              v.description('The field to sort results by. The default is <code>Name</code>.'),
            ),
          ]),
          SortOrder: v.intersect([
            NotebookInstanceSortOrderSchema,
            v.pipe(v.any(), v.description('The sort order for results. ')),
          ]),
          NameContains: v.intersect([
            NotebookInstanceNameContainsSchema,
            v.pipe(
              v.any(),
              v.description(
                "A string in the notebook instances' name. This filter returns only notebook instances whose name contains the specified string.",
              ),
            ),
          ]),
          CreationTimeBefore: v.intersect([
            CreationTimeSchema,
            v.pipe(
              v.any(),
              v.description(
                'A filter that returns only notebook instances that were created before the specified time (timestamp). ',
              ),
            ),
          ]),
          CreationTimeAfter: v.intersect([
            CreationTimeSchema,
            v.pipe(
              v.any(),
              v.description(
                'A filter that returns only notebook instances that were created after the specified time (timestamp).',
              ),
            ),
          ]),
          LastModifiedTimeBefore: v.intersect([
            LastModifiedTimeSchema,
            v.pipe(
              v.any(),
              v.description(
                'A filter that returns only notebook instances that were modified before the specified time (timestamp).',
              ),
            ),
          ]),
          LastModifiedTimeAfter: v.intersect([
            LastModifiedTimeSchema,
            v.pipe(
              v.any(),
              v.description(
                'A filter that returns only notebook instances that were modified after the specified time (timestamp).',
              ),
            ),
          ]),
          StatusEquals: v.intersect([
            NotebookInstanceStatusSchema,
            v.pipe(
              v.any(),
              v.description(
                'A filter that returns only notebook instances with the specified status.',
              ),
            ),
          ]),
          NotebookInstanceLifecycleConfigNameContains: v.intersect([
            NotebookInstanceLifecycleConfigNameSchema,
            v.pipe(
              v.any(),
              v.description(
                'A string in the name of a notebook instances lifecycle configuration associated with this notebook instance. This filter returns only notebook instances associated with a lifecycle configuration with a name that contains the specified string.',
              ),
            ),
          ]),
          DefaultCodeRepositoryContains: v.intersect([
            CodeRepositoryContainsSchema,
            v.pipe(
              v.any(),
              v.description(
                'A string in the name or URL of a Git repository associated with this notebook instance. This filter returns only notebook instances associated with a git repository with a name that contains the specified string.',
              ),
            ),
          ]),
          AdditionalCodeRepositoryEquals: v.intersect([
            CodeRepositoryNameOrUrlSchema,
            v.pipe(
              v.any(),
              v.description(
                'A filter that returns only notebook instances with associated with the specified git repository.',
              ),
            ),
          ]),
        }),
      ),
    )
    .output(ListNotebookInstancesOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
