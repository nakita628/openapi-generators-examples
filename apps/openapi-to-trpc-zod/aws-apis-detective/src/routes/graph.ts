import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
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
      z.object({
        GraphArn: z
          .string()
          .regex(/^arn:aws[-\w]{0,10}?:detective:[-\w]{2,20}?:\d{12}?:graph:[abcdef\d]{32}?$/)
          .meta({ description: 'The ARN of the behavior graph.' }),
        AccountIds: z
          .array(AccountIdSchema)
          .min(1)
          .max(200)
          .meta({
            description:
              'The list of Amazon Web Services accounts to get data source package information on.',
          }),
      }),
    )
    .output(BatchGetGraphMemberDatasourcesResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postGraph: t.procedure
    .input(
      z.object({
        Tags: z
          .record(z.string(), TagValueSchema)
          .meta({
            description:
              'The tags to assign to the new behavior graph. You can add up to 50 tags. For each tag, you provide the tag key and the tag value. Each tag key can contain up to 128 characters. Each tag value can contain up to 256 characters.',
          })
          .exactOptional(),
      }),
    )
    .output(CreateGraphResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postGraphMembers: t.procedure
    .input(
      z.object({
        GraphArn: z
          .string()
          .regex(/^arn:aws[-\w]{0,10}?:detective:[-\w]{2,20}?:\d{12}?:graph:[abcdef\d]{32}?$/)
          .meta({ description: 'The ARN of the behavior graph.' }),
        Message: z
          .string()
          .min(1)
          .max(1000)
          .meta({
            description:
              'Customized message text to include in the invitation email message to the invited member accounts.',
          })
          .exactOptional(),
        DisableEmailNotification: z
          .boolean()
          .meta({
            description:
              '<p>if set to <code>true</code>, then the invited accounts do not receive email notifications. By default, this is set to <code>false</code>, and the invited accounts receive email notifications.</p> <p>Organization accounts in the organization behavior graph do not receive email notifications.</p>',
          })
          .exactOptional(),
        Accounts: z
          .array(AccountSchema)
          .min(1)
          .max(50)
          .meta({
            description:
              'The list of Amazon Web Services accounts to invite or to enable. You can invite or enable up to 50 accounts at a time. For each invited account, the account list contains the account identifier and the Amazon Web Services account root user email address. For organization accounts in the organization behavior graph, the email address is not required.',
          }),
      }),
    )
    .output(CreateMembersResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postGraphRemoval: t.procedure
    .input(
      z.object({
        GraphArn: z
          .string()
          .regex(/^arn:aws[-\w]{0,10}?:detective:[-\w]{2,20}?:\d{12}?:graph:[abcdef\d]{32}?$/)
          .meta({ description: 'The ARN of the behavior graph to disable.' }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postGraphMembersRemoval: t.procedure
    .input(
      z.object({
        GraphArn: z
          .string()
          .regex(/^arn:aws[-\w]{0,10}?:detective:[-\w]{2,20}?:\d{12}?:graph:[abcdef\d]{32}?$/)
          .meta({ description: 'The ARN of the behavior graph to remove members from.' }),
        AccountIds: z
          .array(AccountIdSchema)
          .min(1)
          .max(50)
          .meta({
            description:
              'The list of Amazon Web Services account identifiers for the member accounts to remove from the behavior graph. You can remove up to 50 member accounts at a time.',
          }),
      }),
    )
    .output(DeleteMembersResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postGraphMembersGet: t.procedure
    .input(
      z.object({
        GraphArn: z
          .string()
          .regex(/^arn:aws[-\w]{0,10}?:detective:[-\w]{2,20}?:\d{12}?:graph:[abcdef\d]{32}?$/)
          .meta({
            description: 'The ARN of the behavior graph for which to request the member details.',
          }),
        AccountIds: z
          .array(AccountIdSchema)
          .min(1)
          .max(50)
          .meta({
            description:
              '<p>The list of Amazon Web Services account identifiers for the member account for which to return member details. You can request details for up to 50 member accounts at a time.</p> <p>You cannot use <code>GetMembers</code> to retrieve information about member accounts that were removed from the behavior graph.</p>',
          }),
      }),
    )
    .output(GetMembersResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postGraphDatasourcesList: t.procedure
    .input(
      z.object({
        MaxResults: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
        GraphArn: z
          .string()
          .regex(/^arn:aws[-\w]{0,10}?:detective:[-\w]{2,20}?:\d{12}?:graph:[abcdef\d]{32}?$/)
          .meta({ description: 'The ARN of the behavior graph.' }),
      }),
    )
    .output(ListDatasourcePackagesResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postGraphMembersList: t.procedure
    .input(
      z.object({
        MaxResults: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
        GraphArn: z
          .string()
          .regex(/^arn:aws[-\w]{0,10}?:detective:[-\w]{2,20}?:\d{12}?:graph:[abcdef\d]{32}?$/)
          .meta({
            description:
              'The ARN of the behavior graph for which to retrieve the list of member accounts.',
          }),
      }),
    )
    .output(ListMembersResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postGraphMemberMonitoringstate: t.procedure
    .input(
      z.object({
        GraphArn: z
          .string()
          .regex(/^arn:aws[-\w]{0,10}?:detective:[-\w]{2,20}?:\d{12}?:graph:[abcdef\d]{32}?$/)
          .meta({ description: 'The ARN of the behavior graph.' }),
        AccountId: z
          .string()
          .regex(/^[0-9]+$/)
          .length(12)
          .meta({
            description:
              '<p>The account ID of the member account to try to enable.</p> <p>The account must be an invited member account with a status of <code>ACCEPTED_BUT_DISABLED</code>. </p>',
          }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postGraphDatasourcesUpdate: t.procedure
    .input(
      z.object({
        GraphArn: z
          .string()
          .regex(/^arn:aws[-\w]{0,10}?:detective:[-\w]{2,20}?:\d{12}?:graph:[abcdef\d]{32}?$/)
          .meta({ description: 'The ARN of the behavior graph.' }),
        DatasourcePackages: z
          .array(DatasourcePackageSchema)
          .min(1)
          .max(25)
          .meta({ description: 'The data source package start for the behavior graph.' }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
