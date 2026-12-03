import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          workspaceId: Schema.String.check(
            Schema.isPattern(/[0-9A-Za-z][-.0-9A-Z_a-z]*/),
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 64, {
              expected: 'a string of at most 64 characters',
            }),
          ).annotate({ description: 'A workspace ID.' }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(DescribeAlertManagerDefinitionResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putWorkspacesWorkspaceIdAlertmanagerDefinition: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          workspaceId: Schema.String.check(
            Schema.isPattern(/[0-9A-Za-z][-.0-9A-Z_a-z]*/),
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 64, {
              expected: 'a string of at most 64 characters',
            }),
          ).annotate({ description: 'A workspace ID.' }),
          clientToken: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/[!-~]+/),
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
              Schema.makeFilter((input) => [...input].length <= 64, {
                expected: 'a string of at most 64 characters',
              }),
            ).annotate({
              description: 'An identifier used to ensure the idempotency of a write request.',
            }),
          ),
          data: Schema.String.annotate({ description: 'The alert manager definition data.' }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PutAlertManagerDefinitionResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWorkspacesWorkspaceIdAlertmanagerDefinition: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          workspaceId: Schema.String.check(
            Schema.isPattern(/[0-9A-Za-z][-.0-9A-Z_a-z]*/),
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 64, {
              expected: 'a string of at most 64 characters',
            }),
          ).annotate({ description: 'A workspace ID.' }),
          clientToken: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/[!-~]+/),
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
              Schema.makeFilter((input) => [...input].length <= 64, {
                expected: 'a string of at most 64 characters',
              }),
            ).annotate({
              description: 'An identifier used to ensure the idempotency of a write request.',
            }),
          ),
          data: Schema.String.annotate({ description: 'The alert manager definition data.' }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CreateAlertManagerDefinitionResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteWorkspacesWorkspaceIdAlertmanagerDefinition: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          clientToken: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/[!-~]+/),
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
              Schema.makeFilter((input) => [...input].length <= 64, {
                expected: 'a string of at most 64 characters',
              }),
            ).annotate({
              description: 'An identifier used to ensure the idempotency of a write request.',
            }),
          ),
          workspaceId: Schema.String.check(
            Schema.isPattern(/[0-9A-Za-z][-.0-9A-Z_a-z]*/),
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 64, {
              expected: 'a string of at most 64 characters',
            }),
          ).annotate({ description: 'A workspace ID.' }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWorkspacesWorkspaceIdLogging: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          workspaceId: Schema.String.check(
            Schema.isPattern(/[0-9A-Za-z][-.0-9A-Z_a-z]*/),
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 64, {
              expected: 'a string of at most 64 characters',
            }),
          ).annotate({ description: 'A workspace ID.' }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(DescribeLoggingConfigurationResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putWorkspacesWorkspaceIdLogging: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          workspaceId: Schema.String.check(
            Schema.isPattern(/[0-9A-Za-z][-.0-9A-Z_a-z]*/),
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 64, {
              expected: 'a string of at most 64 characters',
            }),
          ).annotate({ description: 'A workspace ID.' }),
          clientToken: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/[!-~]+/),
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
              Schema.makeFilter((input) => [...input].length <= 64, {
                expected: 'a string of at most 64 characters',
              }),
            ).annotate({
              description: 'An identifier used to ensure the idempotency of a write request.',
            }),
          ),
          logGroupArn: Schema.String.check(
            Schema.isPattern(
              /^arn:aws[a-z0-9-]*:logs:[a-z0-9-]+:\d{12}:log-group:[A-Za-z0-9\.\-\_\#\/]{1,512}\:\*$/,
            ),
          ).annotate({
            description:
              'The ARN of the CW log group to which the vended log data will be published.',
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(UpdateLoggingConfigurationResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWorkspacesWorkspaceIdLogging: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          workspaceId: Schema.String.check(
            Schema.isPattern(/[0-9A-Za-z][-.0-9A-Z_a-z]*/),
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 64, {
              expected: 'a string of at most 64 characters',
            }),
          ).annotate({ description: 'A workspace ID.' }),
          clientToken: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/[!-~]+/),
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
              Schema.makeFilter((input) => [...input].length <= 64, {
                expected: 'a string of at most 64 characters',
              }),
            ).annotate({
              description: 'An identifier used to ensure the idempotency of a write request.',
            }),
          ),
          logGroupArn: Schema.String.check(
            Schema.isPattern(
              /^arn:aws[a-z0-9-]*:logs:[a-z0-9-]+:\d{12}:log-group:[A-Za-z0-9\.\-\_\#\/]{1,512}\:\*$/,
            ),
          ).annotate({
            description:
              'The ARN of the CW log group to which the vended log data will be published.',
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CreateLoggingConfigurationResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteWorkspacesWorkspaceIdLogging: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          clientToken: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/[!-~]+/),
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
              Schema.makeFilter((input) => [...input].length <= 64, {
                expected: 'a string of at most 64 characters',
              }),
            ).annotate({
              description: 'An identifier used to ensure the idempotency of a write request.',
            }),
          ),
          workspaceId: Schema.String.check(
            Schema.isPattern(/[0-9A-Za-z][-.0-9A-Z_a-z]*/),
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 64, {
              expected: 'a string of at most 64 characters',
            }),
          ).annotate({ description: 'A workspace ID.' }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWorkspacesWorkspaceIdRulegroupsnamespaces: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          maxResults: Schema.optionalKey(
            Schema.Number.check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(1000),
            ),
          ),
          name: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/[0-9A-Za-z][-.0-9A-Z_a-z]*/),
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
              Schema.makeFilter((input) => [...input].length <= 64, {
                expected: 'a string of at most 64 characters',
              }),
            ).annotate({ description: 'The namespace name that the rule group belong to.' }),
          ),
          nextToken: Schema.optionalKey(
            Schema.String.annotate({
              description: 'A token used to access the next page in a paginated result set.',
            }),
          ),
          workspaceId: Schema.String.check(
            Schema.isPattern(/[0-9A-Za-z][-.0-9A-Z_a-z]*/),
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 64, {
              expected: 'a string of at most 64 characters',
            }),
          ).annotate({ description: 'A workspace ID.' }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ListRuleGroupsNamespacesResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWorkspacesWorkspaceIdRulegroupsnamespaces: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          workspaceId: Schema.String.check(
            Schema.isPattern(/[0-9A-Za-z][-.0-9A-Z_a-z]*/),
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 64, {
              expected: 'a string of at most 64 characters',
            }),
          ).annotate({ description: 'A workspace ID.' }),
          clientToken: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/[!-~]+/),
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
              Schema.makeFilter((input) => [...input].length <= 64, {
                expected: 'a string of at most 64 characters',
              }),
            ).annotate({
              description: 'An identifier used to ensure the idempotency of a write request.',
            }),
          ),
          data: Schema.String.annotate({ description: 'The rule groups namespace data.' }),
          name: Schema.String.check(
            Schema.isPattern(/[0-9A-Za-z][-.0-9A-Z_a-z]*/),
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 64, {
              expected: 'a string of at most 64 characters',
            }),
          ).annotate({ description: 'The namespace name that the rule group belong to.' }),
          tags: Schema.optionalKey(
            Schema.Record(Schema.String, TagValueSchema).annotate({
              description: 'The list of tags assigned to the resource.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CreateRuleGroupsNamespaceResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWorkspaces: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          alias: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
              Schema.makeFilter((input) => [...input].length <= 100, {
                expected: 'a string of at most 100 characters',
              }),
            ).annotate({ description: 'A user-assigned workspace alias.' }),
          ),
          maxResults: Schema.optionalKey(
            Schema.Number.check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(1000),
            ),
          ),
          nextToken: Schema.optionalKey(
            Schema.String.annotate({
              description: 'A token used to access the next page in a paginated result set.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ListWorkspacesResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWorkspaces: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          alias: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
              Schema.makeFilter((input) => [...input].length <= 100, {
                expected: 'a string of at most 100 characters',
              }),
            ).annotate({ description: 'A user-assigned workspace alias.' }),
          ),
          clientToken: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/[!-~]+/),
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
              Schema.makeFilter((input) => [...input].length <= 64, {
                expected: 'a string of at most 64 characters',
              }),
            ).annotate({
              description: 'An identifier used to ensure the idempotency of a write request.',
            }),
          ),
          tags: Schema.optionalKey(
            Schema.Record(Schema.String, TagValueSchema).annotate({
              description: 'The list of tags assigned to the resource.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CreateWorkspaceResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWorkspacesWorkspaceIdRulegroupsnamespacesName: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          name: Schema.String.check(
            Schema.isPattern(/[0-9A-Za-z][-.0-9A-Z_a-z]*/),
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 64, {
              expected: 'a string of at most 64 characters',
            }),
          ).annotate({ description: 'The namespace name that the rule group belong to.' }),
          workspaceId: Schema.String.check(
            Schema.isPattern(/[0-9A-Za-z][-.0-9A-Z_a-z]*/),
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 64, {
              expected: 'a string of at most 64 characters',
            }),
          ).annotate({ description: 'A workspace ID.' }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(DescribeRuleGroupsNamespaceResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putWorkspacesWorkspaceIdRulegroupsnamespacesName: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          name: Schema.String.check(
            Schema.isPattern(/[0-9A-Za-z][-.0-9A-Z_a-z]*/),
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 64, {
              expected: 'a string of at most 64 characters',
            }),
          ).annotate({ description: 'The namespace name that the rule group belong to.' }),
          workspaceId: Schema.String.check(
            Schema.isPattern(/[0-9A-Za-z][-.0-9A-Z_a-z]*/),
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 64, {
              expected: 'a string of at most 64 characters',
            }),
          ).annotate({ description: 'A workspace ID.' }),
          clientToken: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/[!-~]+/),
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
              Schema.makeFilter((input) => [...input].length <= 64, {
                expected: 'a string of at most 64 characters',
              }),
            ).annotate({
              description: 'An identifier used to ensure the idempotency of a write request.',
            }),
          ),
          data: Schema.String.annotate({ description: 'The rule groups namespace data.' }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PutRuleGroupsNamespaceResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteWorkspacesWorkspaceIdRulegroupsnamespacesName: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          clientToken: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/[!-~]+/),
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
              Schema.makeFilter((input) => [...input].length <= 64, {
                expected: 'a string of at most 64 characters',
              }),
            ).annotate({
              description: 'An identifier used to ensure the idempotency of a write request.',
            }),
          ),
          name: Schema.String.check(
            Schema.isPattern(/[0-9A-Za-z][-.0-9A-Z_a-z]*/),
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 64, {
              expected: 'a string of at most 64 characters',
            }),
          ).annotate({ description: 'The namespace name that the rule group belong to.' }),
          workspaceId: Schema.String.check(
            Schema.isPattern(/[0-9A-Za-z][-.0-9A-Z_a-z]*/),
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 64, {
              expected: 'a string of at most 64 characters',
            }),
          ).annotate({ description: 'A workspace ID.' }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWorkspacesWorkspaceId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          workspaceId: Schema.String.check(
            Schema.isPattern(/[0-9A-Za-z][-.0-9A-Z_a-z]*/),
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 64, {
              expected: 'a string of at most 64 characters',
            }),
          ).annotate({ description: 'A workspace ID.' }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(DescribeWorkspaceResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteWorkspacesWorkspaceId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          clientToken: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/[!-~]+/),
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
              Schema.makeFilter((input) => [...input].length <= 64, {
                expected: 'a string of at most 64 characters',
              }),
            ).annotate({
              description: 'An identifier used to ensure the idempotency of a write request.',
            }),
          ),
          workspaceId: Schema.String.check(
            Schema.isPattern(/[0-9A-Za-z][-.0-9A-Z_a-z]*/),
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 64, {
              expected: 'a string of at most 64 characters',
            }),
          ).annotate({ description: 'A workspace ID.' }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWorkspacesWorkspaceIdAlias: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          workspaceId: Schema.String.check(
            Schema.isPattern(/[0-9A-Za-z][-.0-9A-Z_a-z]*/),
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 64, {
              expected: 'a string of at most 64 characters',
            }),
          ).annotate({ description: 'A workspace ID.' }),
          alias: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
              Schema.makeFilter((input) => [...input].length <= 100, {
                expected: 'a string of at most 100 characters',
              }),
            ).annotate({ description: 'A user-assigned workspace alias.' }),
          ),
          clientToken: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/[!-~]+/),
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
              Schema.makeFilter((input) => [...input].length <= 64, {
                expected: 'a string of at most 64 characters',
              }),
            ).annotate({
              description: 'An identifier used to ensure the idempotency of a write request.',
            }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
