import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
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
      v.object({
        workspaceId: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/[0-9A-Za-z][-.0-9A-Z_a-z]*/),
            v.minCodePoints(1),
            v.maxCodePoints(64),
          ),
          v.description('A workspace ID.'),
        ),
      }),
    )
    .output(DescribeAlertManagerDefinitionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putWorkspacesWorkspaceIdAlertmanagerDefinition: t.procedure
    .input(
      v.object({
        workspaceId: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/[0-9A-Za-z][-.0-9A-Z_a-z]*/),
            v.minCodePoints(1),
            v.maxCodePoints(64),
          ),
          v.description('A workspace ID.'),
        ),
        clientToken: v.optional(
          v.pipe(
            v.pipe(v.string(), v.regex(/[!-~]+/), v.minCodePoints(1), v.maxCodePoints(64)),
            v.description('An identifier used to ensure the idempotency of a write request.'),
          ),
        ),
        data: v.pipe(v.string(), v.description('The alert manager definition data.')),
      }),
    )
    .output(PutAlertManagerDefinitionResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWorkspacesWorkspaceIdAlertmanagerDefinition: t.procedure
    .input(
      v.object({
        workspaceId: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/[0-9A-Za-z][-.0-9A-Z_a-z]*/),
            v.minCodePoints(1),
            v.maxCodePoints(64),
          ),
          v.description('A workspace ID.'),
        ),
        clientToken: v.optional(
          v.pipe(
            v.pipe(v.string(), v.regex(/[!-~]+/), v.minCodePoints(1), v.maxCodePoints(64)),
            v.description('An identifier used to ensure the idempotency of a write request.'),
          ),
        ),
        data: v.pipe(v.string(), v.description('The alert manager definition data.')),
      }),
    )
    .output(CreateAlertManagerDefinitionResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteWorkspacesWorkspaceIdAlertmanagerDefinition: t.procedure
    .input(
      v.object({
        clientToken: v.optional(
          v.pipe(
            v.pipe(v.string(), v.regex(/[!-~]+/), v.minCodePoints(1), v.maxCodePoints(64)),
            v.description('An identifier used to ensure the idempotency of a write request.'),
          ),
        ),
        workspaceId: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/[0-9A-Za-z][-.0-9A-Z_a-z]*/),
            v.minCodePoints(1),
            v.maxCodePoints(64),
          ),
          v.description('A workspace ID.'),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWorkspacesWorkspaceIdLogging: t.procedure
    .input(
      v.object({
        workspaceId: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/[0-9A-Za-z][-.0-9A-Z_a-z]*/),
            v.minCodePoints(1),
            v.maxCodePoints(64),
          ),
          v.description('A workspace ID.'),
        ),
      }),
    )
    .output(DescribeLoggingConfigurationResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putWorkspacesWorkspaceIdLogging: t.procedure
    .input(
      v.object({
        workspaceId: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/[0-9A-Za-z][-.0-9A-Z_a-z]*/),
            v.minCodePoints(1),
            v.maxCodePoints(64),
          ),
          v.description('A workspace ID.'),
        ),
        clientToken: v.optional(
          v.pipe(
            v.pipe(v.string(), v.regex(/[!-~]+/), v.minCodePoints(1), v.maxCodePoints(64)),
            v.description('An identifier used to ensure the idempotency of a write request.'),
          ),
        ),
        logGroupArn: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^arn:aws[a-z0-9-]*:logs:[a-z0-9-]+:\d{12}:log-group:[A-Za-z0-9\.\-\_\#\/]{1,512}\:\*$/,
            ),
          ),
          v.description(
            'The ARN of the CW log group to which the vended log data will be published.',
          ),
        ),
      }),
    )
    .output(UpdateLoggingConfigurationResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWorkspacesWorkspaceIdLogging: t.procedure
    .input(
      v.object({
        workspaceId: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/[0-9A-Za-z][-.0-9A-Z_a-z]*/),
            v.minCodePoints(1),
            v.maxCodePoints(64),
          ),
          v.description('A workspace ID.'),
        ),
        clientToken: v.optional(
          v.pipe(
            v.pipe(v.string(), v.regex(/[!-~]+/), v.minCodePoints(1), v.maxCodePoints(64)),
            v.description('An identifier used to ensure the idempotency of a write request.'),
          ),
        ),
        logGroupArn: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^arn:aws[a-z0-9-]*:logs:[a-z0-9-]+:\d{12}:log-group:[A-Za-z0-9\.\-\_\#\/]{1,512}\:\*$/,
            ),
          ),
          v.description(
            'The ARN of the CW log group to which the vended log data will be published.',
          ),
        ),
      }),
    )
    .output(CreateLoggingConfigurationResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteWorkspacesWorkspaceIdLogging: t.procedure
    .input(
      v.object({
        clientToken: v.optional(
          v.pipe(
            v.pipe(v.string(), v.regex(/[!-~]+/), v.minCodePoints(1), v.maxCodePoints(64)),
            v.description('An identifier used to ensure the idempotency of a write request.'),
          ),
        ),
        workspaceId: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/[0-9A-Za-z][-.0-9A-Z_a-z]*/),
            v.minCodePoints(1),
            v.maxCodePoints(64),
          ),
          v.description('A workspace ID.'),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWorkspacesWorkspaceIdRulegroupsnamespaces: t.procedure
    .input(
      v.object({
        maxResults: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(1000))),
        name: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/[0-9A-Za-z][-.0-9A-Z_a-z]*/),
              v.minCodePoints(1),
              v.maxCodePoints(64),
            ),
            v.description('The namespace name that the rule group belong to.'),
          ),
        ),
        nextToken: v.optional(
          v.pipe(
            v.string(),
            v.description('A token used to access the next page in a paginated result set.'),
          ),
        ),
        workspaceId: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/[0-9A-Za-z][-.0-9A-Z_a-z]*/),
            v.minCodePoints(1),
            v.maxCodePoints(64),
          ),
          v.description('A workspace ID.'),
        ),
      }),
    )
    .output(ListRuleGroupsNamespacesResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWorkspacesWorkspaceIdRulegroupsnamespaces: t.procedure
    .input(
      v.object({
        workspaceId: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/[0-9A-Za-z][-.0-9A-Z_a-z]*/),
            v.minCodePoints(1),
            v.maxCodePoints(64),
          ),
          v.description('A workspace ID.'),
        ),
        clientToken: v.optional(
          v.pipe(
            v.pipe(v.string(), v.regex(/[!-~]+/), v.minCodePoints(1), v.maxCodePoints(64)),
            v.description('An identifier used to ensure the idempotency of a write request.'),
          ),
        ),
        data: v.pipe(v.string(), v.description('The rule groups namespace data.')),
        name: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/[0-9A-Za-z][-.0-9A-Z_a-z]*/),
            v.minCodePoints(1),
            v.maxCodePoints(64),
          ),
          v.description('The namespace name that the rule group belong to.'),
        ),
        tags: v.optional(
          v.pipe(
            v.record(v.string(), TagValueSchema),
            v.description('The list of tags assigned to the resource.'),
          ),
        ),
      }),
    )
    .output(CreateRuleGroupsNamespaceResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWorkspaces: t.procedure
    .input(
      v.partial(
        v.object({
          alias: v.pipe(
            v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(100)),
            v.description('A user-assigned workspace alias.'),
          ),
          maxResults: v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(1000)),
          nextToken: v.pipe(
            v.string(),
            v.description('A token used to access the next page in a paginated result set.'),
          ),
        }),
      ),
    )
    .output(ListWorkspacesResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWorkspaces: t.procedure
    .input(
      v.partial(
        v.object({
          alias: v.pipe(
            v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(100)),
            v.description('A user-assigned workspace alias.'),
          ),
          clientToken: v.pipe(
            v.pipe(v.string(), v.regex(/[!-~]+/), v.minCodePoints(1), v.maxCodePoints(64)),
            v.description('An identifier used to ensure the idempotency of a write request.'),
          ),
          tags: v.pipe(
            v.record(v.string(), TagValueSchema),
            v.description('The list of tags assigned to the resource.'),
          ),
        }),
      ),
    )
    .output(CreateWorkspaceResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWorkspacesWorkspaceIdRulegroupsnamespacesName: t.procedure
    .input(
      v.object({
        name: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/[0-9A-Za-z][-.0-9A-Z_a-z]*/),
            v.minCodePoints(1),
            v.maxCodePoints(64),
          ),
          v.description('The namespace name that the rule group belong to.'),
        ),
        workspaceId: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/[0-9A-Za-z][-.0-9A-Z_a-z]*/),
            v.minCodePoints(1),
            v.maxCodePoints(64),
          ),
          v.description('A workspace ID.'),
        ),
      }),
    )
    .output(DescribeRuleGroupsNamespaceResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putWorkspacesWorkspaceIdRulegroupsnamespacesName: t.procedure
    .input(
      v.object({
        name: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/[0-9A-Za-z][-.0-9A-Z_a-z]*/),
            v.minCodePoints(1),
            v.maxCodePoints(64),
          ),
          v.description('The namespace name that the rule group belong to.'),
        ),
        workspaceId: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/[0-9A-Za-z][-.0-9A-Z_a-z]*/),
            v.minCodePoints(1),
            v.maxCodePoints(64),
          ),
          v.description('A workspace ID.'),
        ),
        clientToken: v.optional(
          v.pipe(
            v.pipe(v.string(), v.regex(/[!-~]+/), v.minCodePoints(1), v.maxCodePoints(64)),
            v.description('An identifier used to ensure the idempotency of a write request.'),
          ),
        ),
        data: v.pipe(v.string(), v.description('The rule groups namespace data.')),
      }),
    )
    .output(PutRuleGroupsNamespaceResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteWorkspacesWorkspaceIdRulegroupsnamespacesName: t.procedure
    .input(
      v.object({
        clientToken: v.optional(
          v.pipe(
            v.pipe(v.string(), v.regex(/[!-~]+/), v.minCodePoints(1), v.maxCodePoints(64)),
            v.description('An identifier used to ensure the idempotency of a write request.'),
          ),
        ),
        name: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/[0-9A-Za-z][-.0-9A-Z_a-z]*/),
            v.minCodePoints(1),
            v.maxCodePoints(64),
          ),
          v.description('The namespace name that the rule group belong to.'),
        ),
        workspaceId: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/[0-9A-Za-z][-.0-9A-Z_a-z]*/),
            v.minCodePoints(1),
            v.maxCodePoints(64),
          ),
          v.description('A workspace ID.'),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWorkspacesWorkspaceId: t.procedure
    .input(
      v.object({
        workspaceId: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/[0-9A-Za-z][-.0-9A-Z_a-z]*/),
            v.minCodePoints(1),
            v.maxCodePoints(64),
          ),
          v.description('A workspace ID.'),
        ),
      }),
    )
    .output(DescribeWorkspaceResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteWorkspacesWorkspaceId: t.procedure
    .input(
      v.object({
        clientToken: v.optional(
          v.pipe(
            v.pipe(v.string(), v.regex(/[!-~]+/), v.minCodePoints(1), v.maxCodePoints(64)),
            v.description('An identifier used to ensure the idempotency of a write request.'),
          ),
        ),
        workspaceId: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/[0-9A-Za-z][-.0-9A-Z_a-z]*/),
            v.minCodePoints(1),
            v.maxCodePoints(64),
          ),
          v.description('A workspace ID.'),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWorkspacesWorkspaceIdAlias: t.procedure
    .input(
      v.object({
        workspaceId: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/[0-9A-Za-z][-.0-9A-Z_a-z]*/),
            v.minCodePoints(1),
            v.maxCodePoints(64),
          ),
          v.description('A workspace ID.'),
        ),
        alias: v.optional(
          v.pipe(
            v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(100)),
            v.description('A user-assigned workspace alias.'),
          ),
        ),
        clientToken: v.optional(
          v.pipe(
            v.pipe(v.string(), v.regex(/[!-~]+/), v.minCodePoints(1), v.maxCodePoints(64)),
            v.description('An identifier used to ensure the idempotency of a write request.'),
          ),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
