import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  CreateAlertManagerDefinitionResponseSchema,
  CreateLoggingConfigurationResponseSchema,
  CreateRuleGroupsNamespaceResponseSchema,
  CreateWorkspaceResponseSchema,
  DescribeAlertManagerDefinitionResponseSchema,
  DescribeLoggingConfigurationResponseSchema,
  DescribeRuleGroupsNamespaceResponseSchema,
  DescribeWorkspaceResponseSchema,
  ListRuleGroupsNamespacesResponseSchema,
  ListWorkspacesResponseSchema,
  PutAlertManagerDefinitionResponseSchema,
  PutRuleGroupsNamespaceResponseSchema,
  TagValueSchema,
  UpdateLoggingConfigurationResponseSchema,
} from '../components'

const t = initTRPC.create()

export const workspacesRouter = t.router({
  getWorkspacesWorkspaceIdAlertmanagerDefinition: t.procedure
    .input(
      z.object({
        workspaceId: z
          .string()
          .regex(/[0-9A-Za-z][-.0-9A-Z_a-z]*/)
          .min(1)
          .max(64)
          .meta({ description: 'A workspace ID.' }),
      }),
    )
    .output(DescribeAlertManagerDefinitionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putWorkspacesWorkspaceIdAlertmanagerDefinition: t.procedure
    .input(
      z.object({
        workspaceId: z
          .string()
          .regex(/[0-9A-Za-z][-.0-9A-Z_a-z]*/)
          .min(1)
          .max(64)
          .meta({ description: 'A workspace ID.' }),
        clientToken: z
          .string()
          .regex(/[!-~]+/)
          .min(1)
          .max(64)
          .meta({ description: 'An identifier used to ensure the idempotency of a write request.' })
          .exactOptional(),
        data: z.string().meta({ description: 'The alert manager definition data.' }),
      }),
    )
    .output(PutAlertManagerDefinitionResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWorkspacesWorkspaceIdAlertmanagerDefinition: t.procedure
    .input(
      z.object({
        workspaceId: z
          .string()
          .regex(/[0-9A-Za-z][-.0-9A-Z_a-z]*/)
          .min(1)
          .max(64)
          .meta({ description: 'A workspace ID.' }),
        clientToken: z
          .string()
          .regex(/[!-~]+/)
          .min(1)
          .max(64)
          .meta({ description: 'An identifier used to ensure the idempotency of a write request.' })
          .exactOptional(),
        data: z.string().meta({ description: 'The alert manager definition data.' }),
      }),
    )
    .output(CreateAlertManagerDefinitionResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteWorkspacesWorkspaceIdAlertmanagerDefinition: t.procedure
    .input(
      z.object({
        clientToken: z
          .string()
          .regex(/[!-~]+/)
          .min(1)
          .max(64)
          .meta({ description: 'An identifier used to ensure the idempotency of a write request.' })
          .exactOptional(),
        workspaceId: z
          .string()
          .regex(/[0-9A-Za-z][-.0-9A-Z_a-z]*/)
          .min(1)
          .max(64)
          .meta({ description: 'A workspace ID.' }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWorkspacesWorkspaceIdLogging: t.procedure
    .input(
      z.object({
        workspaceId: z
          .string()
          .regex(/[0-9A-Za-z][-.0-9A-Z_a-z]*/)
          .min(1)
          .max(64)
          .meta({ description: 'A workspace ID.' }),
      }),
    )
    .output(DescribeLoggingConfigurationResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putWorkspacesWorkspaceIdLogging: t.procedure
    .input(
      z.object({
        workspaceId: z
          .string()
          .regex(/[0-9A-Za-z][-.0-9A-Z_a-z]*/)
          .min(1)
          .max(64)
          .meta({ description: 'A workspace ID.' }),
        clientToken: z
          .string()
          .regex(/[!-~]+/)
          .min(1)
          .max(64)
          .meta({ description: 'An identifier used to ensure the idempotency of a write request.' })
          .exactOptional(),
        logGroupArn: z
          .string()
          .regex(
            /^arn:aws[a-z0-9-]*:logs:[a-z0-9-]+:\d{12}:log-group:[A-Za-z0-9\.\-\_\#\/]{1,512}\:\*$/,
          )
          .meta({
            description:
              'The ARN of the CW log group to which the vended log data will be published.',
          }),
      }),
    )
    .output(UpdateLoggingConfigurationResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWorkspacesWorkspaceIdLogging: t.procedure
    .input(
      z.object({
        workspaceId: z
          .string()
          .regex(/[0-9A-Za-z][-.0-9A-Z_a-z]*/)
          .min(1)
          .max(64)
          .meta({ description: 'A workspace ID.' }),
        clientToken: z
          .string()
          .regex(/[!-~]+/)
          .min(1)
          .max(64)
          .meta({ description: 'An identifier used to ensure the idempotency of a write request.' })
          .exactOptional(),
        logGroupArn: z
          .string()
          .regex(
            /^arn:aws[a-z0-9-]*:logs:[a-z0-9-]+:\d{12}:log-group:[A-Za-z0-9\.\-\_\#\/]{1,512}\:\*$/,
          )
          .meta({
            description:
              'The ARN of the CW log group to which the vended log data will be published.',
          }),
      }),
    )
    .output(CreateLoggingConfigurationResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteWorkspacesWorkspaceIdLogging: t.procedure
    .input(
      z.object({
        clientToken: z
          .string()
          .regex(/[!-~]+/)
          .min(1)
          .max(64)
          .meta({ description: 'An identifier used to ensure the idempotency of a write request.' })
          .exactOptional(),
        workspaceId: z
          .string()
          .regex(/[0-9A-Za-z][-.0-9A-Z_a-z]*/)
          .min(1)
          .max(64)
          .meta({ description: 'A workspace ID.' }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWorkspacesWorkspaceIdRulegroupsnamespaces: t.procedure
    .input(
      z.object({
        maxResults: z.int().min(1).max(1000).exactOptional(),
        name: z
          .string()
          .regex(/[0-9A-Za-z][-.0-9A-Z_a-z]*/)
          .min(1)
          .max(64)
          .meta({ description: 'The namespace name that the rule group belong to.' })
          .exactOptional(),
        nextToken: z
          .string()
          .meta({ description: 'A token used to access the next page in a paginated result set.' })
          .exactOptional(),
        workspaceId: z
          .string()
          .regex(/[0-9A-Za-z][-.0-9A-Z_a-z]*/)
          .min(1)
          .max(64)
          .meta({ description: 'A workspace ID.' }),
      }),
    )
    .output(ListRuleGroupsNamespacesResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWorkspacesWorkspaceIdRulegroupsnamespaces: t.procedure
    .input(
      z.object({
        workspaceId: z
          .string()
          .regex(/[0-9A-Za-z][-.0-9A-Z_a-z]*/)
          .min(1)
          .max(64)
          .meta({ description: 'A workspace ID.' }),
        clientToken: z
          .string()
          .regex(/[!-~]+/)
          .min(1)
          .max(64)
          .meta({ description: 'An identifier used to ensure the idempotency of a write request.' })
          .exactOptional(),
        data: z.string().meta({ description: 'The rule groups namespace data.' }),
        name: z
          .string()
          .regex(/[0-9A-Za-z][-.0-9A-Z_a-z]*/)
          .min(1)
          .max(64)
          .meta({ description: 'The namespace name that the rule group belong to.' }),
        tags: z
          .record(z.string(), TagValueSchema)
          .meta({ description: 'The list of tags assigned to the resource.' })
          .exactOptional(),
      }),
    )
    .output(CreateRuleGroupsNamespaceResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWorkspaces: t.procedure
    .input(
      z.object({
        alias: z
          .string()
          .min(1)
          .max(100)
          .meta({ description: 'A user-assigned workspace alias.' })
          .exactOptional(),
        maxResults: z.int().min(1).max(1000).exactOptional(),
        nextToken: z
          .string()
          .meta({ description: 'A token used to access the next page in a paginated result set.' })
          .exactOptional(),
      }),
    )
    .output(ListWorkspacesResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWorkspaces: t.procedure
    .input(
      z.object({
        alias: z
          .string()
          .min(1)
          .max(100)
          .meta({ description: 'A user-assigned workspace alias.' })
          .exactOptional(),
        clientToken: z
          .string()
          .regex(/[!-~]+/)
          .min(1)
          .max(64)
          .meta({ description: 'An identifier used to ensure the idempotency of a write request.' })
          .exactOptional(),
        tags: z
          .record(z.string(), TagValueSchema)
          .meta({ description: 'The list of tags assigned to the resource.' })
          .exactOptional(),
      }),
    )
    .output(CreateWorkspaceResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWorkspacesWorkspaceIdRulegroupsnamespacesName: t.procedure
    .input(
      z.object({
        name: z
          .string()
          .regex(/[0-9A-Za-z][-.0-9A-Z_a-z]*/)
          .min(1)
          .max(64)
          .meta({ description: 'The namespace name that the rule group belong to.' }),
        workspaceId: z
          .string()
          .regex(/[0-9A-Za-z][-.0-9A-Z_a-z]*/)
          .min(1)
          .max(64)
          .meta({ description: 'A workspace ID.' }),
      }),
    )
    .output(DescribeRuleGroupsNamespaceResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putWorkspacesWorkspaceIdRulegroupsnamespacesName: t.procedure
    .input(
      z.object({
        name: z
          .string()
          .regex(/[0-9A-Za-z][-.0-9A-Z_a-z]*/)
          .min(1)
          .max(64)
          .meta({ description: 'The namespace name that the rule group belong to.' }),
        workspaceId: z
          .string()
          .regex(/[0-9A-Za-z][-.0-9A-Z_a-z]*/)
          .min(1)
          .max(64)
          .meta({ description: 'A workspace ID.' }),
        clientToken: z
          .string()
          .regex(/[!-~]+/)
          .min(1)
          .max(64)
          .meta({ description: 'An identifier used to ensure the idempotency of a write request.' })
          .exactOptional(),
        data: z.string().meta({ description: 'The rule groups namespace data.' }),
      }),
    )
    .output(PutRuleGroupsNamespaceResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteWorkspacesWorkspaceIdRulegroupsnamespacesName: t.procedure
    .input(
      z.object({
        clientToken: z
          .string()
          .regex(/[!-~]+/)
          .min(1)
          .max(64)
          .meta({ description: 'An identifier used to ensure the idempotency of a write request.' })
          .exactOptional(),
        name: z
          .string()
          .regex(/[0-9A-Za-z][-.0-9A-Z_a-z]*/)
          .min(1)
          .max(64)
          .meta({ description: 'The namespace name that the rule group belong to.' }),
        workspaceId: z
          .string()
          .regex(/[0-9A-Za-z][-.0-9A-Z_a-z]*/)
          .min(1)
          .max(64)
          .meta({ description: 'A workspace ID.' }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWorkspacesWorkspaceId: t.procedure
    .input(
      z.object({
        workspaceId: z
          .string()
          .regex(/[0-9A-Za-z][-.0-9A-Z_a-z]*/)
          .min(1)
          .max(64)
          .meta({ description: 'A workspace ID.' }),
      }),
    )
    .output(DescribeWorkspaceResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteWorkspacesWorkspaceId: t.procedure
    .input(
      z.object({
        clientToken: z
          .string()
          .regex(/[!-~]+/)
          .min(1)
          .max(64)
          .meta({ description: 'An identifier used to ensure the idempotency of a write request.' })
          .exactOptional(),
        workspaceId: z
          .string()
          .regex(/[0-9A-Za-z][-.0-9A-Z_a-z]*/)
          .min(1)
          .max(64)
          .meta({ description: 'A workspace ID.' }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWorkspacesWorkspaceIdAlias: t.procedure
    .input(
      z.object({
        workspaceId: z
          .string()
          .regex(/[0-9A-Za-z][-.0-9A-Z_a-z]*/)
          .min(1)
          .max(64)
          .meta({ description: 'A workspace ID.' }),
        alias: z
          .string()
          .min(1)
          .max(100)
          .meta({ description: 'A user-assigned workspace alias.' })
          .exactOptional(),
        clientToken: z
          .string()
          .regex(/[!-~]+/)
          .min(1)
          .max(64)
          .meta({ description: 'An identifier used to ensure the idempotency of a write request.' })
          .exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
