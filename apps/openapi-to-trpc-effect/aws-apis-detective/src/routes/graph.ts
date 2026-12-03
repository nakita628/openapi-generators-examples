import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          GraphArn: Schema.String.check(
            Schema.isPattern(
              /^arn:aws[-\w]{0,10}?:detective:[-\w]{2,20}?:\d{12}?:graph:[abcdef\d]{32}?$/,
            ),
          ).annotate({ description: 'The ARN of the behavior graph.' }),
          AccountIds: Schema.Array(AccountIdSchema)
            .check(Schema.isMinLength(1), Schema.isMaxLength(200))
            .annotate({
              description:
                'The list of Amazon Web Services accounts to get data source package information on.',
            }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(BatchGetGraphMemberDatasourcesResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postGraph: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Tags: Schema.optionalKey(
            Schema.Record(Schema.String, TagValueSchema).annotate({
              description:
                'The tags to assign to the new behavior graph. You can add up to 50 tags. For each tag, you provide the tag key and the tag value. Each tag key can contain up to 128 characters. Each tag value can contain up to 256 characters.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CreateGraphResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postGraphMembers: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          GraphArn: Schema.String.check(
            Schema.isPattern(
              /^arn:aws[-\w]{0,10}?:detective:[-\w]{2,20}?:\d{12}?:graph:[abcdef\d]{32}?$/,
            ),
          ).annotate({ description: 'The ARN of the behavior graph.' }),
          Message: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
              Schema.makeFilter((input) => [...input].length <= 1000, {
                expected: 'a string of at most 1000 characters',
              }),
            ).annotate({
              description:
                'Customized message text to include in the invitation email message to the invited member accounts.',
            }),
          ),
          DisableEmailNotification: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                '<p>if set to <code>true</code>, then the invited accounts do not receive email notifications. By default, this is set to <code>false</code>, and the invited accounts receive email notifications.</p> <p>Organization accounts in the organization behavior graph do not receive email notifications.</p>',
            }),
          ),
          Accounts: Schema.Array(AccountSchema)
            .check(Schema.isMinLength(1), Schema.isMaxLength(50))
            .annotate({
              description:
                'The list of Amazon Web Services accounts to invite or to enable. You can invite or enable up to 50 accounts at a time. For each invited account, the account list contains the account identifier and the Amazon Web Services account root user email address. For organization accounts in the organization behavior graph, the email address is not required.',
            }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CreateMembersResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postGraphRemoval: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          GraphArn: Schema.String.check(
            Schema.isPattern(
              /^arn:aws[-\w]{0,10}?:detective:[-\w]{2,20}?:\d{12}?:graph:[abcdef\d]{32}?$/,
            ),
          ).annotate({ description: 'The ARN of the behavior graph to disable.' }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postGraphMembersRemoval: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          GraphArn: Schema.String.check(
            Schema.isPattern(
              /^arn:aws[-\w]{0,10}?:detective:[-\w]{2,20}?:\d{12}?:graph:[abcdef\d]{32}?$/,
            ),
          ).annotate({ description: 'The ARN of the behavior graph to remove members from.' }),
          AccountIds: Schema.Array(AccountIdSchema)
            .check(Schema.isMinLength(1), Schema.isMaxLength(50))
            .annotate({
              description:
                'The list of Amazon Web Services account identifiers for the member accounts to remove from the behavior graph. You can remove up to 50 member accounts at a time.',
            }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(DeleteMembersResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postGraphMembersGet: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          GraphArn: Schema.String.check(
            Schema.isPattern(
              /^arn:aws[-\w]{0,10}?:detective:[-\w]{2,20}?:\d{12}?:graph:[abcdef\d]{32}?$/,
            ),
          ).annotate({
            description: 'The ARN of the behavior graph for which to request the member details.',
          }),
          AccountIds: Schema.Array(AccountIdSchema)
            .check(Schema.isMinLength(1), Schema.isMaxLength(50))
            .annotate({
              description:
                '<p>The list of Amazon Web Services account identifiers for the member account for which to return member details. You can request details for up to 50 member accounts at a time.</p> <p>You cannot use <code>GetMembers</code> to retrieve information about member accounts that were removed from the behavior graph.</p>',
            }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(GetMembersResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postGraphDatasourcesList: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          MaxResults: Schema.optionalKey(Schema.String),
          NextToken: Schema.optionalKey(Schema.String),
          GraphArn: Schema.String.check(
            Schema.isPattern(
              /^arn:aws[-\w]{0,10}?:detective:[-\w]{2,20}?:\d{12}?:graph:[abcdef\d]{32}?$/,
            ),
          ).annotate({ description: 'The ARN of the behavior graph.' }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ListDatasourcePackagesResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postGraphMembersList: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          MaxResults: Schema.optionalKey(Schema.String),
          NextToken: Schema.optionalKey(Schema.String),
          GraphArn: Schema.String.check(
            Schema.isPattern(
              /^arn:aws[-\w]{0,10}?:detective:[-\w]{2,20}?:\d{12}?:graph:[abcdef\d]{32}?$/,
            ),
          ).annotate({
            description:
              'The ARN of the behavior graph for which to retrieve the list of member accounts.',
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ListMembersResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postGraphMemberMonitoringstate: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          GraphArn: Schema.String.check(
            Schema.isPattern(
              /^arn:aws[-\w]{0,10}?:detective:[-\w]{2,20}?:\d{12}?:graph:[abcdef\d]{32}?$/,
            ),
          ).annotate({ description: 'The ARN of the behavior graph.' }),
          AccountId: Schema.String.check(
            Schema.isPattern(/^[0-9]+$/),
            Schema.makeFilter((input) => [...input].length === 12, {
              expected: 'a string of 12 characters',
            }),
          ).annotate({
            description:
              '<p>The account ID of the member account to try to enable.</p> <p>The account must be an invited member account with a status of <code>ACCEPTED_BUT_DISABLED</code>. </p>',
          }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postGraphDatasourcesUpdate: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          GraphArn: Schema.String.check(
            Schema.isPattern(
              /^arn:aws[-\w]{0,10}?:detective:[-\w]{2,20}?:\d{12}?:graph:[abcdef\d]{32}?$/,
            ),
          ).annotate({ description: 'The ARN of the behavior graph.' }),
          DatasourcePackages: Schema.Array(DatasourcePackageSchema)
            .check(Schema.isMinLength(1), Schema.isMaxLength(25))
            .annotate({ description: 'The data source package start for the behavior graph.' }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
