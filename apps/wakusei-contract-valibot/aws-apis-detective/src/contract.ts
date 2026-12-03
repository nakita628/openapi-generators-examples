import { oc } from '@orpc/contract'
import * as v from 'valibot'
import {
  AccountIdSchema,
  AccountSchema,
  BatchGetGraphMemberDatasourcesResponseSchema,
  BatchGetMembershipDatasourcesResponseSchema,
  CreateGraphResponseSchema,
  CreateMembersResponseSchema,
  DatasourcePackageSchema,
  DeleteMembersResponseSchema,
  DescribeOrganizationConfigurationResponseSchema,
  GetMembersResponseSchema,
  GraphArnSchema,
  ListDatasourcePackagesResponseSchema,
  ListGraphsResponseSchema,
  ListInvitationsResponseSchema,
  ListMembersResponseSchema,
  ListOrganizationAdminAccountsResponseSchema,
  ListTagsForResourceResponseSchema,
  TagKeySchema,
  TagResourceResponseSchema,
  TagValueSchema,
  UntagResourceResponseSchema,
} from './components'

export const contract = {
  putInvitation: oc
    .route({
      method: 'PUT',
      path: '/invitation',
      description:
        '<p>Accepts an invitation for the member account to contribute data to a behavior graph. This operation can only be called by an invited member account. </p> <p>The request provides the ARN of behavior graph.</p> <p>The member account status in the graph must be <code>INVITED</code>.</p>',
      successDescription: 'Success',
    })
    .input(
      v.object({
        GraphArn: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^arn:aws[-\w]{0,10}?:detective:[-\w]{2,20}?:\d{12}?:graph:[abcdef\d]{32}?$/),
          ),
          v.description(
            '<p>The ARN of the behavior graph that the member account is accepting the invitation for.</p> <p>The member account status in the behavior graph must be <code>INVITED</code>.</p>',
          ),
        ),
      }),
    ),
  postGraphDatasourcesGet: oc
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
    .output(BatchGetGraphMemberDatasourcesResponseSchema),
  postMembershipDatasourcesGet: oc
    .route({
      method: 'POST',
      path: '/membership/datasources/get',
      description: 'Gets information on the data source package history for an account.',
      successDescription: 'Success',
    })
    .input(
      v.object({
        GraphArns: v.pipe(
          v.pipe(v.array(GraphArnSchema), v.minLength(1), v.maxLength(50)),
          v.description('The ARN of the behavior graph.'),
        ),
      }),
    )
    .output(BatchGetMembershipDatasourcesResponseSchema),
  postGraph: oc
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
    .output(CreateGraphResponseSchema),
  postGraphMembers: oc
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
    .output(CreateMembersResponseSchema),
  postGraphRemoval: oc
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
    ),
  postGraphMembersRemoval: oc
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
    .output(DeleteMembersResponseSchema),
  postOrgsDescribeOrganizationConfiguration: oc
    .route({
      method: 'POST',
      path: '/orgs/describeOrganizationConfiguration',
      description:
        '<p>Returns information about the configuration for the organization behavior graph. Currently indicates whether to automatically enable new organization accounts as member accounts.</p> <p>Can only be called by the Detective administrator account for the organization. </p>',
      successDescription: 'Success',
    })
    .input(
      v.object({
        GraphArn: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^arn:aws[-\w]{0,10}?:detective:[-\w]{2,20}?:\d{12}?:graph:[abcdef\d]{32}?$/),
          ),
          v.description('The ARN of the organization behavior graph.'),
        ),
      }),
    )
    .output(DescribeOrganizationConfigurationResponseSchema),
  postOrgsDisableAdminAccount: oc.route({
    method: 'POST',
    path: '/orgs/disableAdminAccount',
    description:
      '<p>Removes the Detective administrator account in the current Region. Deletes the organization behavior graph.</p> <p>Can only be called by the organization management account.</p> <p>Removing the Detective administrator account does not affect the delegated administrator account for Detective in Organizations.</p> <p>To remove the delegated administrator account in Organizations, use the Organizations API. Removing the delegated administrator account also removes the Detective administrator account in all Regions, except for Regions where the Detective administrator account is the organization management account.</p>',
    successDescription: 'Success',
  }),
  postMembershipRemoval: oc
    .route({
      method: 'POST',
      path: '/membership/removal',
      description:
        '<p>Removes the member account from the specified behavior graph. This operation can only be called by an invited member account that has the <code>ENABLED</code> status.</p> <p> <code>DisassociateMembership</code> cannot be called by an organization account in the organization behavior graph. For the organization behavior graph, the Detective administrator account determines which organization accounts to enable or disable as member accounts.</p>',
      successDescription: 'Success',
    })
    .input(
      v.object({
        GraphArn: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^arn:aws[-\w]{0,10}?:detective:[-\w]{2,20}?:\d{12}?:graph:[abcdef\d]{32}?$/),
          ),
          v.description(
            "<p>The ARN of the behavior graph to remove the member account from.</p> <p>The member account's member status in the behavior graph must be <code>ENABLED</code>.</p>",
          ),
        ),
      }),
    ),
  postOrgsEnableAdminAccount: oc
    .route({
      method: 'POST',
      path: '/orgs/enableAdminAccount',
      description:
        '<p>Designates the Detective administrator account for the organization in the current Region.</p> <p>If the account does not have Detective enabled, then enables Detective for that account and creates a new behavior graph.</p> <p>Can only be called by the organization management account.</p> <p>If the organization has a delegated administrator account in Organizations, then the Detective administrator account must be either the delegated administrator account or the organization management account.</p> <p>If the organization does not have a delegated administrator account in Organizations, then you can choose any account in the organization. If you choose an account other than the organization management account, Detective calls Organizations to make that account the delegated administrator account for Detective. The organization management account cannot be the delegated administrator account.</p>',
      successDescription: 'Success',
    })
    .input(
      v.object({
        AccountId: v.pipe(
          v.pipe(v.string(), v.regex(/^[0-9]+$/), v.codePoints(12)),
          v.description(
            'The Amazon Web Services account identifier of the account to designate as the Detective administrator account for the organization.',
          ),
        ),
      }),
    ),
  postGraphMembersGet: oc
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
    .output(GetMembersResponseSchema),
  postGraphDatasourcesList: oc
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
    .output(ListDatasourcePackagesResponseSchema),
  postGraphsList: oc
    .route({
      method: 'POST',
      path: '/graphs/list',
      description:
        '<p>Returns the list of behavior graphs that the calling account is an administrator account of. This operation can only be called by an administrator account.</p> <p>Because an account can currently only be the administrator of one behavior graph within a Region, the results always contain a single behavior graph.</p>',
      successDescription: 'Success',
    })
    .input(v.object({ MaxResults: v.optional(v.string()), NextToken: v.optional(v.string()) }))
    .output(ListGraphsResponseSchema),
  postInvitationsList: oc
    .route({
      method: 'POST',
      path: '/invitations/list',
      description:
        '<p>Retrieves the list of open and accepted behavior graph invitations for the member account. This operation can only be called by an invited member account.</p> <p>Open invitations are invitations that the member account has not responded to.</p> <p>The results do not include behavior graphs for which the member account declined the invitation. The results also do not include behavior graphs that the member account resigned from or was removed from.</p>',
      successDescription: 'Success',
    })
    .input(v.object({ MaxResults: v.optional(v.string()), NextToken: v.optional(v.string()) }))
    .output(ListInvitationsResponseSchema),
  postGraphMembersList: oc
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
    .output(ListMembersResponseSchema),
  postOrgsAdminAccountslist: oc
    .route({
      method: 'POST',
      path: '/orgs/adminAccountslist',
      description:
        'Returns information about the Detective administrator account for an organization. Can only be called by the organization management account.',
      successDescription: 'Success',
    })
    .input(v.object({ MaxResults: v.optional(v.string()), NextToken: v.optional(v.string()) }))
    .output(ListOrganizationAdminAccountsResponseSchema),
  getTagsResourceArn: oc
    .route({
      method: 'GET',
      path: '/tags/{ResourceArn}',
      description: 'Returns the tag values that are assigned to a behavior graph.',
      successDescription: 'Success',
    })
    .input(
      v.object({
        ResourceArn: v.pipe(
          v.string(),
          v.regex(/^arn:aws[-\w]{0,10}?:detective:[-\w]{2,20}?:\d{12}?:graph:[abcdef\d]{32}?$/),
        ),
      }),
    )
    .output(ListTagsForResourceResponseSchema),
  postTagsResourceArn: oc
    .route({
      method: 'POST',
      path: '/tags/{ResourceArn}',
      description: 'Applies tag values to a behavior graph.',
      successStatus: 204,
      successDescription: 'Success',
    })
    .input(
      v.object({
        ResourceArn: v.pipe(
          v.string(),
          v.regex(/^arn:aws[-\w]{0,10}?:detective:[-\w]{2,20}?:\d{12}?:graph:[abcdef\d]{32}?$/),
        ),
        Tags: v.pipe(
          v.record(v.string(), TagValueSchema),
          v.description(
            'The tags to assign to the behavior graph. You can add up to 50 tags. For each tag, you provide the tag key and the tag value. Each tag key can contain up to 128 characters. Each tag value can contain up to 256 characters.',
          ),
        ),
      }),
    )
    .output(TagResourceResponseSchema),
  postInvitationRemoval: oc
    .route({
      method: 'POST',
      path: '/invitation/removal',
      description:
        '<p>Rejects an invitation to contribute the account data to a behavior graph. This operation must be called by an invited member account that has the <code>INVITED</code> status.</p> <p> <code>RejectInvitation</code> cannot be called by an organization account in the organization behavior graph. In the organization behavior graph, organization accounts do not receive an invitation.</p>',
      successDescription: 'Success',
    })
    .input(
      v.object({
        GraphArn: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^arn:aws[-\w]{0,10}?:detective:[-\w]{2,20}?:\d{12}?:graph:[abcdef\d]{32}?$/),
          ),
          v.description(
            "<p>The ARN of the behavior graph to reject the invitation to.</p> <p>The member account's current member status in the behavior graph must be <code>INVITED</code>.</p>",
          ),
        ),
      }),
    ),
  postGraphMemberMonitoringstate: oc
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
    ),
  deleteTagsResourceArnTagKeys: oc
    .route({
      method: 'DELETE',
      path: '/tags/{ResourceArn}#tagKeys',
      description: 'Removes tags from a behavior graph.',
      successStatus: 204,
      successDescription: 'Success',
    })
    .input(
      v.object({
        ResourceArn: v.pipe(
          v.string(),
          v.regex(/^arn:aws[-\w]{0,10}?:detective:[-\w]{2,20}?:\d{12}?:graph:[abcdef\d]{32}?$/),
        ),
        tagKeys: v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(TagKeySchema),
          v.minLength(1),
          v.maxLength(50),
        ),
      }),
    )
    .output(UntagResourceResponseSchema),
  postGraphDatasourcesUpdate: oc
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
    ),
  postOrgsUpdateOrganizationConfiguration: oc
    .route({
      method: 'POST',
      path: '/orgs/updateOrganizationConfiguration',
      description:
        'Updates the configuration for the Organizations integration in the current Region. Can only be called by the Detective administrator account for the organization.',
      successDescription: 'Success',
    })
    .input(
      v.object({
        GraphArn: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^arn:aws[-\w]{0,10}?:detective:[-\w]{2,20}?:\d{12}?:graph:[abcdef\d]{32}?$/),
          ),
          v.description('The ARN of the organization behavior graph.'),
        ),
        AutoEnable: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Indicates whether to automatically enable new organization accounts as member accounts in the organization behavior graph.',
            ),
          ),
        ),
      }),
    ),
}
