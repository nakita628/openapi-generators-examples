import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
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
      z.object({
        account_id: z.string(),
        context_name: z
          .enum(['all', 'dev', 'dev-server', 'branch-deploy', 'deploy-preview', 'production'])
          .exactOptional(),
        scope: z.enum(['builds', 'functions', 'runtime', 'post-processing']).exactOptional(),
        site_id: z.string().exactOptional(),
      }),
    )
    .output(z.array(EnvVarSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAccountsAccountIdEnv: t.procedure
    .input(
      z.object({
        account_id: z.string(),
        site_id: z.string().exactOptional(),
        body: z.array(
          z.object({
            key: z
              .string()
              .meta({
                description:
                  'The existing or new name of the key, if you wish to rename it (case-sensitive)',
              })
              .exactOptional(),
            scopes: z
              .array(z.enum(['builds', 'functions', 'runtime', 'post-processing']))
              .meta({
                description:
                  'The scopes that this environment variable is set to (Pro plans and above)',
              })
              .exactOptional(),
            values: z.array(EnvVarValueSchema).exactOptional(),
            is_secret: z
              .boolean()
              .meta({
                description:
                  "Secret values are only readable by code running on Netlify's systems. With secrets, only the local development context values are readable from the UI, API, and CLI. By default, environment variable values are not secret.",
              })
              .exactOptional(),
          }),
        ),
      }),
    )
    .output(z.array(EnvVarSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAccountsAccountIdEnvKey: t.procedure
    .input(
      z.object({ account_id: z.string(), key: z.string(), site_id: z.string().exactOptional() }),
    )
    .output(EnvVarSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putAccountsAccountIdEnvKey: t.procedure
    .input(
      z.object({
        account_id: z.string(),
        key: z.string(),
        site_id: z.string().exactOptional(),
        scopes: z
          .array(z.enum(['builds', 'functions', 'runtime', 'post-processing']))
          .meta({
            description:
              'The scopes that this environment variable is set to (Pro plans and above)',
          })
          .exactOptional(),
        values: z.array(EnvVarValueSchema).exactOptional(),
        is_secret: z
          .boolean()
          .meta({
            description:
              "Secret values are only readable by code running on Netlify's systems. With secrets, only the local development context values are readable from the UI, API, and CLI. By default, environment variable values are not secret.",
          })
          .exactOptional(),
      }),
    )
    .output(EnvVarSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAccountsAccountIdEnvKey: t.procedure
    .input(
      z.object({ account_id: z.string(), key: z.string(), site_id: z.string().exactOptional() }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchAccountsAccountIdEnvKey: t.procedure
    .input(
      z.object({
        account_id: z.string(),
        key: z.string(),
        site_id: z.string().exactOptional(),
        context: z
          .enum([
            'all',
            'dev',
            'dev-server',
            'branch-deploy',
            'deploy-preview',
            'production',
            'branch',
          ])
          .meta({
            description:
              'The deploy context in which this value will be used. `dev` refers to local development when running `netlify dev`. `branch` must be provided with a value in `context_parameter`.',
          })
          .exactOptional(),
        context_parameter: z
          .string()
          .meta({
            description:
              'An additional parameter for custom branches. Currently, this is used for providing a branch name when `context=branch`.',
          })
          .exactOptional(),
        value: z
          .string()
          .meta({ description: "The environment variable's unencrypted value" })
          .exactOptional(),
      }),
    )
    .output(EnvVarSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAccountsAccountIdEnvKeyValueId: t.procedure
    .input(
      z.object({
        account_id: z.string(),
        id: z.string(),
        key: z.string(),
        site_id: z.string().exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAccountsTypes: t.procedure.output(z.array(AccountTypeSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getAccounts: t.procedure.output(z.array(AccountMembershipSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postAccounts: t.procedure
    .input(AccountSetupSchema)
    .output(AccountMembershipSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAccountsAccountId: t.procedure
    .input(z.object({ account_id: z.string() }))
    .output(AccountMembershipSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putAccountsAccountId: t.procedure
    .input(
      z.object({
        account_id: z.string(),
        name: z.string().exactOptional(),
        slug: z.string().exactOptional(),
        type_id: z.string().exactOptional(),
        extra_seats_block: z.int().exactOptional(),
        billing_name: z.string().exactOptional(),
        billing_email: z.string().exactOptional(),
        billing_details: z.string().exactOptional(),
      }),
    )
    .output(AccountMembershipSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAccountsAccountId: t.procedure.input(z.object({ account_id: z.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getAccountsAccountIdAudit: t.procedure
    .input(
      z.object({
        account_id: z.string(),
        query: z.string().exactOptional(),
        log_type: z.string().exactOptional(),
        page: z.int32().exactOptional(),
        per_page: z.int32().exactOptional(),
      }),
    )
    .output(z.array(AuditLogSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAccountsAccountIdAiGatewayToken: t.procedure
    .input(z.object({ account_id: z.string() }))
    .output(AiGatewayTokenSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
