import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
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
      v.object({
        account_id: v.string(),
        context_name: v.optional(
          v.picklist(['all', 'dev', 'dev-server', 'branch-deploy', 'deploy-preview', 'production']),
        ),
        scope: v.optional(v.picklist(['builds', 'functions', 'runtime', 'post-processing'])),
        site_id: v.optional(v.string()),
      }),
    )
    .output(v.array(EnvVarSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAccountsAccountIdEnv: t.procedure
    .input(
      v.object({
        account_id: v.string(),
        site_id: v.optional(v.string()),
        body: v.array(
          v.partial(
            v.object({
              key: v.pipe(
                v.string(),
                v.description(
                  'The existing or new name of the key, if you wish to rename it (case-sensitive)',
                ),
              ),
              scopes: v.pipe(
                v.array(v.picklist(['builds', 'functions', 'runtime', 'post-processing'])),
                v.description(
                  'The scopes that this environment variable is set to (Pro plans and above)',
                ),
              ),
              values: v.array(EnvVarValueSchema),
              is_secret: v.pipe(
                v.boolean(),
                v.description(
                  "Secret values are only readable by code running on Netlify's systems. With secrets, only the local development context values are readable from the UI, API, and CLI. By default, environment variable values are not secret.",
                ),
              ),
            }),
          ),
        ),
      }),
    )
    .output(v.array(EnvVarSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAccountsAccountIdEnvKey: t.procedure
    .input(v.object({ account_id: v.string(), key: v.string(), site_id: v.optional(v.string()) }))
    .output(EnvVarSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putAccountsAccountIdEnvKey: t.procedure
    .input(
      v.object({
        account_id: v.string(),
        key: v.string(),
        site_id: v.optional(v.string()),
        scopes: v.optional(
          v.pipe(
            v.array(v.picklist(['builds', 'functions', 'runtime', 'post-processing'])),
            v.description(
              'The scopes that this environment variable is set to (Pro plans and above)',
            ),
          ),
        ),
        values: v.optional(v.array(EnvVarValueSchema)),
        is_secret: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              "Secret values are only readable by code running on Netlify's systems. With secrets, only the local development context values are readable from the UI, API, and CLI. By default, environment variable values are not secret.",
            ),
          ),
        ),
      }),
    )
    .output(EnvVarSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAccountsAccountIdEnvKey: t.procedure
    .input(v.object({ account_id: v.string(), key: v.string(), site_id: v.optional(v.string()) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchAccountsAccountIdEnvKey: t.procedure
    .input(
      v.object({
        account_id: v.string(),
        key: v.string(),
        site_id: v.optional(v.string()),
        context: v.optional(
          v.pipe(
            v.picklist([
              'all',
              'dev',
              'dev-server',
              'branch-deploy',
              'deploy-preview',
              'production',
              'branch',
            ]),
            v.description(
              'The deploy context in which this value will be used. `dev` refers to local development when running `netlify dev`. `branch` must be provided with a value in `context_parameter`.',
            ),
          ),
        ),
        context_parameter: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'An additional parameter for custom branches. Currently, this is used for providing a branch name when `context=branch`.',
            ),
          ),
        ),
        value: v.optional(
          v.pipe(v.string(), v.description("The environment variable's unencrypted value")),
        ),
      }),
    )
    .output(EnvVarSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAccountsAccountIdEnvKeyValueId: t.procedure
    .input(
      v.object({
        account_id: v.string(),
        id: v.string(),
        key: v.string(),
        site_id: v.optional(v.string()),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAccountsTypes: t.procedure.output(v.array(AccountTypeSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getAccounts: t.procedure.output(v.array(AccountMembershipSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postAccounts: t.procedure
    .input(AccountSetupSchema)
    .output(AccountMembershipSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAccountsAccountId: t.procedure
    .input(v.object({ account_id: v.string() }))
    .output(AccountMembershipSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putAccountsAccountId: t.procedure
    .input(
      v.object({
        account_id: v.string(),
        name: v.optional(v.string()),
        slug: v.optional(v.string()),
        type_id: v.optional(v.string()),
        extra_seats_block: v.optional(v.pipe(v.number(), v.integer())),
        billing_name: v.optional(v.string()),
        billing_email: v.optional(v.string()),
        billing_details: v.optional(v.string()),
      }),
    )
    .output(AccountMembershipSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAccountsAccountId: t.procedure.input(v.object({ account_id: v.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getAccountsAccountIdAudit: t.procedure
    .input(
      v.object({
        account_id: v.string(),
        query: v.optional(v.string()),
        log_type: v.optional(v.string()),
        page: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
        per_page: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
      }),
    )
    .output(v.array(AuditLogSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAccountsAccountIdAiGatewayToken: t.procedure
    .input(v.object({ account_id: v.string() }))
    .output(AiGatewayTokenSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
