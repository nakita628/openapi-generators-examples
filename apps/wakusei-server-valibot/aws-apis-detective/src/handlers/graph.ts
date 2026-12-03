import { os } from '@orpc/server'
import * as v from 'valibot'
import {
  AccountIdSchema,
  AccountSchema,
  BatchGetGraphMemberDatasourcesResponseSchema,
  CreateGraphResponseSchema,
  CreateMembersResponseSchema,
  DatasourcePackageSchema,
  DeleteMembersResponseSchema,
  GetMembersResponseSchema,
  ListDatasourcePackagesResponseSchema,
  ListMembersResponseSchema,
  TagValueSchema,
} from '../components'

export const postGraphDatasourcesGet = os
  .route({
    method: 'POST',
    path: '/graph/datasources/get',
    description: 'Gets data source package information for the behavior graph.',
    successDescription: 'Success',
  })
  .input(
    v.object({
      GraphArn: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^arn:aws[-\w]{0,10}?:detective:[-\w]{2,20}?:\d{12}?:graph:[abcdef\d]{32}?$/),
        ),
        v.description('The ARN of the behavior graph.'),
      ),
      AccountIds: v.pipe(
        v.pipe(v.array(AccountIdSchema), v.minLength(1), v.maxLength(200)),
        v.description(
          'The list of Amazon Web Services accounts to get data source package information on.',
        ),
      ),
    }),
  )
  .output(BatchGetGraphMemberDatasourcesResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postGraph = os
  .route({
    method: 'POST',
    path: '/graph',
    description:
      '<p>Creates a new behavior graph for the calling account, and sets that account as the administrator account. This operation is called by the account that is enabling Detective.</p> <p>Before you try to enable Detective, make sure that your account has been enrolled in Amazon GuardDuty for at least 48 hours. If you do not meet this requirement, you cannot enable Detective. If you do meet the GuardDuty prerequisite, then when you make the request to enable Detective, it checks whether your data volume is within the Detective quota. If it exceeds the quota, then you cannot enable Detective. </p> <p>The operation also enables Detective for the calling account in the currently selected Region. It returns the ARN of the new behavior graph.</p> <p> <code>CreateGraph</code> triggers a process to create the corresponding data tables for the new behavior graph.</p> <p>An account can only be the administrator account for one behavior graph within a Region. If the same account calls <code>CreateGraph</code> with the same administrator account, it always returns the same behavior graph ARN. It does not create a new behavior graph.</p>',
    successDescription: 'Success',
  })
  .input(
    v.partial(
      v.object({
        Tags: v.pipe(
          v.record(v.string(), TagValueSchema),
          v.description(
            'The tags to assign to the new behavior graph. You can add up to 50 tags. For each tag, you provide the tag key and the tag value. Each tag key can contain up to 128 characters. Each tag value can contain up to 256 characters.',
          ),
        ),
      }),
    ),
  )
  .output(CreateGraphResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postGraphMembers = os
  .route({
    method: 'POST',
    path: '/graph/members',
    description:
      '<p> <code>CreateMembers</code> is used to send invitations to accounts. For the organization behavior graph, the Detective administrator account uses <code>CreateMembers</code> to enable organization accounts as member accounts.</p> <p>For invited accounts, <code>CreateMembers</code> sends a request to invite the specified Amazon Web Services accounts to be member accounts in the behavior graph. This operation can only be called by the administrator account for a behavior graph. </p> <p> <code>CreateMembers</code> verifies the accounts and then invites the verified accounts. The administrator can optionally specify to not send invitation emails to the member accounts. This would be used when the administrator manages their member accounts centrally.</p> <p>For organization accounts in the organization behavior graph, <code>CreateMembers</code> attempts to enable the accounts. The organization accounts do not receive invitations.</p> <p>The request provides the behavior graph ARN and the list of accounts to invite or to enable.</p> <p>The response separates the requested accounts into two lists:</p> <ul> <li> <p>The accounts that <code>CreateMembers</code> was able to process. For invited accounts, includes member accounts that are being verified, that have passed verification and are to be invited, and that have failed verification. For organization accounts in the organization behavior graph, includes accounts that can be enabled and that cannot be enabled.</p> </li> <li> <p>The accounts that <code>CreateMembers</code> was unable to process. This list includes accounts that were already invited to be member accounts in the behavior graph.</p> </li> </ul>',
    successDescription: 'Success',
  })
  .input(
    v.object({
      GraphArn: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^arn:aws[-\w]{0,10}?:detective:[-\w]{2,20}?:\d{12}?:graph:[abcdef\d]{32}?$/),
        ),
        v.description('The ARN of the behavior graph.'),
      ),
      Message: v.optional(
        v.pipe(
          v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(1000)),
          v.description(
            'Customized message text to include in the invitation email message to the invited member accounts.',
          ),
        ),
      ),
      DisableEmailNotification: v.optional(
        v.pipe(
          v.boolean(),
          v.description(
            '<p>if set to <code>true</code>, then the invited accounts do not receive email notifications. By default, this is set to <code>false</code>, and the invited accounts receive email notifications.</p> <p>Organization accounts in the organization behavior graph do not receive email notifications.</p>',
          ),
        ),
      ),
      Accounts: v.pipe(
        v.pipe(v.array(AccountSchema), v.minLength(1), v.maxLength(50)),
        v.description(
          'The list of Amazon Web Services accounts to invite or to enable. You can invite or enable up to 50 accounts at a time. For each invited account, the account list contains the account identifier and the Amazon Web Services account root user email address. For organization accounts in the organization behavior graph, the email address is not required.',
        ),
      ),
    }),
  )
  .output(CreateMembersResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postGraphRemoval = os
  .route({
    method: 'POST',
    path: '/graph/removal',
    description:
      "<p>Disables the specified behavior graph and queues it to be deleted. This operation removes the behavior graph from each member account's list of behavior graphs.</p> <p> <code>DeleteGraph</code> can only be called by the administrator account for a behavior graph.</p>",
    successDescription: 'Success',
  })
  .input(
    v.object({
      GraphArn: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^arn:aws[-\w]{0,10}?:detective:[-\w]{2,20}?:\d{12}?:graph:[abcdef\d]{32}?$/),
        ),
        v.description('The ARN of the behavior graph to disable.'),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postGraphMembersRemoval = os
  .route({
    method: 'POST',
    path: '/graph/members/removal',
    description:
      '<p>Removes the specified member accounts from the behavior graph. The removed accounts no longer contribute data to the behavior graph. This operation can only be called by the administrator account for the behavior graph.</p> <p>For invited accounts, the removed accounts are deleted from the list of accounts in the behavior graph. To restore the account, the administrator account must send another invitation.</p> <p>For organization accounts in the organization behavior graph, the Detective administrator account can always enable the organization account again. Organization accounts that are not enabled as member accounts are not included in the <code>ListMembers</code> results for the organization behavior graph.</p> <p>An administrator account cannot use <code>DeleteMembers</code> to remove their own account from the behavior graph. To disable a behavior graph, the administrator account uses the <code>DeleteGraph</code> API method.</p>',
    successDescription: 'Success',
  })
  .input(
    v.object({
      GraphArn: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^arn:aws[-\w]{0,10}?:detective:[-\w]{2,20}?:\d{12}?:graph:[abcdef\d]{32}?$/),
        ),
        v.description('The ARN of the behavior graph to remove members from.'),
      ),
      AccountIds: v.pipe(
        v.pipe(v.array(AccountIdSchema), v.minLength(1), v.maxLength(50)),
        v.description(
          'The list of Amazon Web Services account identifiers for the member accounts to remove from the behavior graph. You can remove up to 50 member accounts at a time.',
        ),
      ),
    }),
  )
  .output(DeleteMembersResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postGraphMembersGet = os
  .route({
    method: 'POST',
    path: '/graph/members/get',
    description:
      'Returns the membership details for specified member accounts for a behavior graph.',
    successDescription: 'Success',
  })
  .input(
    v.object({
      GraphArn: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^arn:aws[-\w]{0,10}?:detective:[-\w]{2,20}?:\d{12}?:graph:[abcdef\d]{32}?$/),
        ),
        v.description('The ARN of the behavior graph for which to request the member details.'),
      ),
      AccountIds: v.pipe(
        v.pipe(v.array(AccountIdSchema), v.minLength(1), v.maxLength(50)),
        v.description(
          '<p>The list of Amazon Web Services account identifiers for the member account for which to return member details. You can request details for up to 50 member accounts at a time.</p> <p>You cannot use <code>GetMembers</code> to retrieve information about member accounts that were removed from the behavior graph.</p>',
        ),
      ),
    }),
  )
  .output(GetMembersResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postGraphDatasourcesList = os
  .route({
    method: 'POST',
    path: '/graph/datasources/list',
    description: 'Lists data source packages in the behavior graph.',
    successDescription: 'Success',
  })
  .input(
    v.object({
      MaxResults: v.optional(v.string()),
      NextToken: v.optional(v.string()),
      GraphArn: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^arn:aws[-\w]{0,10}?:detective:[-\w]{2,20}?:\d{12}?:graph:[abcdef\d]{32}?$/),
        ),
        v.description('The ARN of the behavior graph.'),
      ),
    }),
  )
  .output(ListDatasourcePackagesResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postGraphMembersList = os
  .route({
    method: 'POST',
    path: '/graph/members/list',
    description:
      '<p>Retrieves the list of member accounts for a behavior graph.</p> <p>For invited accounts, the results do not include member accounts that were removed from the behavior graph.</p> <p>For the organization behavior graph, the results do not include organization accounts that the Detective administrator account has not enabled as member accounts.</p>',
    successDescription: 'Success',
  })
  .input(
    v.object({
      MaxResults: v.optional(v.string()),
      NextToken: v.optional(v.string()),
      GraphArn: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^arn:aws[-\w]{0,10}?:detective:[-\w]{2,20}?:\d{12}?:graph:[abcdef\d]{32}?$/),
        ),
        v.description(
          'The ARN of the behavior graph for which to retrieve the list of member accounts.',
        ),
      ),
    }),
  )
  .output(ListMembersResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postGraphMemberMonitoringstate = os
  .route({
    method: 'POST',
    path: '/graph/member/monitoringstate',
    description:
      '<p>Sends a request to enable data ingest for a member account that has a status of <code>ACCEPTED_BUT_DISABLED</code>.</p> <p>For valid member accounts, the status is updated as follows.</p> <ul> <li> <p>If Detective enabled the member account, then the new status is <code>ENABLED</code>.</p> </li> <li> <p>If Detective cannot enable the member account, the status remains <code>ACCEPTED_BUT_DISABLED</code>. </p> </li> </ul>',
    successDescription: 'Success',
  })
  .input(
    v.object({
      GraphArn: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^arn:aws[-\w]{0,10}?:detective:[-\w]{2,20}?:\d{12}?:graph:[abcdef\d]{32}?$/),
        ),
        v.description('The ARN of the behavior graph.'),
      ),
      AccountId: v.pipe(
        v.pipe(v.string(), v.regex(/^[0-9]+$/), v.codePoints(12)),
        v.description(
          '<p>The account ID of the member account to try to enable.</p> <p>The account must be an invited member account with a status of <code>ACCEPTED_BUT_DISABLED</code>. </p>',
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postGraphDatasourcesUpdate = os
  .route({
    method: 'POST',
    path: '/graph/datasources/update',
    description: 'Starts a data source packages for the behavior graph.',
    successDescription: 'Success',
  })
  .input(
    v.object({
      GraphArn: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^arn:aws[-\w]{0,10}?:detective:[-\w]{2,20}?:\d{12}?:graph:[abcdef\d]{32}?$/),
        ),
        v.description('The ARN of the behavior graph.'),
      ),
      DatasourcePackages: v.pipe(
        v.pipe(v.array(DatasourcePackageSchema), v.minLength(1), v.maxLength(25)),
        v.description('The data source package start for the behavior graph.'),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
