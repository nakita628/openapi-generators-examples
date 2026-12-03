import { initTRPC, TRPCError } from '@trpc/server'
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

const t = initTRPC.create()

export const graphRouter = t.router({
  postGraphDatasourcesGet: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postGraph: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postGraphMembers: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postGraphRemoval: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postGraphMembersRemoval: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postGraphMembersGet: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postGraphDatasourcesList: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postGraphMembersList: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postGraphMemberMonitoringstate: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postGraphDatasourcesUpdate: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
