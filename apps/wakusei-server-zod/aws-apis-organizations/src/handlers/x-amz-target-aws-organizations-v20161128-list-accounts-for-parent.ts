import { os } from '@orpc/server'
import * as z from 'zod'
import { ListAccountsForParentResponseSchema, ParentIdSchema } from '../components'

export const postXAmzTargetAWSOrganizationsV20161128ListAccountsForParent = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AWSOrganizationsV20161128.ListAccountsForParent',
    description:
      "<p>Lists the accounts in an organization that are contained by the specified target root or organizational unit (OU). If you specify the root, you get a list of all the accounts that aren't in any OU. If you specify an OU, you get a list of all the accounts in only that OU and not in any child OUs. To get a list of all accounts in the organization, use the <a>ListAccounts</a> operation.</p> <note> <p>Always check the <code>NextToken</code> response parameter for a <code>null</code> value when calling a <code>List*</code> operation. These operations can occasionally return an empty set of results even when there are more results available. The <code>NextToken</code> response parameter value is <code>null</code> <i>only</i> when there are no more results to display.</p> </note> <p>This operation can be called only from the organization's management account or by a member account that is a delegated administrator for an Amazon Web Services service.</p>",
    successDescription: 'Success',
  })
  .input(
    z.object({
      MaxResults: z.string().exactOptional(),
      NextToken: z.string().exactOptional(),
      ParentId: z.intersection(
        ParentIdSchema,
        z
          .any()
          .meta({
            description:
              'The unique identifier (ID) for the parent root or organization unit (OU) whose accounts you want to list.',
          }),
      ),
    }),
  )
  .output(ListAccountsForParentResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
