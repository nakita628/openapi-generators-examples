import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  AccountMembershipSchema,
  AccountSetupSchema,
  AccountTypeSchema,
  AiGatewayTokenSchema,
  AuditLogSchema,
  EnvVarSchema,
  EnvVarValueSchema,
} from '../components'

const t = initTRPC.create()

export const accountsRouter = t.router({
  getAccountsAccountIdEnv: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          account_id: Schema.String,
          context_name: Schema.optionalKey(
            Schema.Literals([
              'all',
              'dev',
              'dev-server',
              'branch-deploy',
              'deploy-preview',
              'production',
            ]),
          ),
          scope: Schema.optionalKey(
            Schema.Literals(['builds', 'functions', 'runtime', 'post-processing']),
          ),
          site_id: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(EnvVarSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAccountsAccountIdEnv: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          account_id: Schema.String,
          site_id: Schema.optionalKey(Schema.String),
          body: Schema.Array(
            Schema.Struct({
              key: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    'The existing or new name of the key, if you wish to rename it (case-sensitive)',
                }),
              ),
              scopes: Schema.optionalKey(
                Schema.Array(
                  Schema.Literals(['builds', 'functions', 'runtime', 'post-processing']),
                ).annotate({
                  description:
                    'The scopes that this environment variable is set to (Pro plans and above)',
                }),
              ),
              values: Schema.optionalKey(Schema.Array(EnvVarValueSchema)),
              is_secret: Schema.optionalKey(
                Schema.Boolean.annotate({
                  description:
                    "Secret values are only readable by code running on Netlify's systems. With secrets, only the local development context values are readable from the UI, API, and CLI. By default, environment variable values are not secret.",
                }),
              ),
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(EnvVarSchema)))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAccountsAccountIdEnvKey: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          account_id: Schema.String,
          key: Schema.String,
          site_id: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(EnvVarSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putAccountsAccountIdEnvKey: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          account_id: Schema.String,
          key: Schema.String,
          site_id: Schema.optionalKey(Schema.String),
          scopes: Schema.optionalKey(
            Schema.Array(
              Schema.Literals(['builds', 'functions', 'runtime', 'post-processing']),
            ).annotate({
              description:
                'The scopes that this environment variable is set to (Pro plans and above)',
            }),
          ),
          values: Schema.optionalKey(Schema.Array(EnvVarValueSchema)),
          is_secret: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                "Secret values are only readable by code running on Netlify's systems. With secrets, only the local development context values are readable from the UI, API, and CLI. By default, environment variable values are not secret.",
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(EnvVarSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAccountsAccountIdEnvKey: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          account_id: Schema.String,
          key: Schema.String,
          site_id: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchAccountsAccountIdEnvKey: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          account_id: Schema.String,
          key: Schema.String,
          site_id: Schema.optionalKey(Schema.String),
          context: Schema.optionalKey(
            Schema.Literals([
              'all',
              'dev',
              'dev-server',
              'branch-deploy',
              'deploy-preview',
              'production',
              'branch',
            ]).annotate({
              description:
                'The deploy context in which this value will be used. `dev` refers to local development when running `netlify dev`. `branch` must be provided with a value in `context_parameter`.',
            }),
          ),
          context_parameter: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'An additional parameter for custom branches. Currently, this is used for providing a branch name when `context=branch`.',
            }),
          ),
          value: Schema.optionalKey(
            Schema.String.annotate({ description: "The environment variable's unencrypted value" }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(EnvVarSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAccountsAccountIdEnvKeyValueId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          account_id: Schema.String,
          id: Schema.String,
          key: Schema.String,
          site_id: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAccountsTypes: t.procedure
    .output(Schema.toStandardSchemaV1(Schema.Array(AccountTypeSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAccounts: t.procedure
    .output(Schema.toStandardSchemaV1(Schema.Array(AccountMembershipSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAccounts: t.procedure
    .input(Schema.toStandardSchemaV1(AccountSetupSchema))
    .output(Schema.toStandardSchemaV1(AccountMembershipSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAccountsAccountId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ account_id: Schema.String })))
    .output(Schema.toStandardSchemaV1(AccountMembershipSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putAccountsAccountId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          account_id: Schema.String,
          name: Schema.optionalKey(Schema.String),
          slug: Schema.optionalKey(Schema.String),
          type_id: Schema.optionalKey(Schema.String),
          extra_seats_block: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          billing_name: Schema.optionalKey(Schema.String),
          billing_email: Schema.optionalKey(Schema.String),
          billing_details: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(AccountMembershipSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAccountsAccountId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ account_id: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAccountsAccountIdAudit: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          account_id: Schema.String,
          query: Schema.optionalKey(Schema.String),
          log_type: Schema.optionalKey(Schema.String),
          page: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          per_page: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(AuditLogSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAccountsAccountIdAiGatewayToken: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ account_id: Schema.String })))
    .output(Schema.toStandardSchemaV1(AiGatewayTokenSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
