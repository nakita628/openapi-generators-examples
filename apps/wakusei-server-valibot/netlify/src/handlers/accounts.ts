import { os } from '@orpc/server'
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

export const getAccountsAccountIdEnv = os
  .route({
    method: 'GET',
    path: '/accounts/{account_id}/env',
    tags: ['environmentVariables'],
    summary: 'List environment variables for a team or site',
    description:
      'Returns all environment variables for an account or site. An account corresponds to a team in the Netlify UI.',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAccountsAccountIdEnv = os
  .route({
    method: 'POST',
    path: '/accounts/{account_id}/env',
    tags: ['environmentVariables'],
    summary: 'Create environment variables',
    description:
      'Creates new environment variables. Granular scopes are available on Pro plans and above.',
    successStatus: 201,
  })
  .input(v.object({ account_id: v.string(), site_id: v.optional(v.string()) }))
  .output(v.array(EnvVarSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAccountsAccountIdEnvKey = os
  .route({
    method: 'GET',
    path: '/accounts/{account_id}/env/{key}',
    tags: ['environmentVariables'],
    summary: 'Get an environment variable',
    description: 'Returns an individual environment variable.',
  })
  .input(v.object({ account_id: v.string(), key: v.string(), site_id: v.optional(v.string()) }))
  .output(EnvVarSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putAccountsAccountIdEnvKey = os
  .route({
    method: 'PUT',
    path: '/accounts/{account_id}/env/{key}',
    tags: ['environmentVariables'],
    summary: 'Update an environment variable',
    description:
      'Updates an existing environment variable and all of its values. Existing values will be replaced by values provided.',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteAccountsAccountIdEnvKey = os
  .route({
    method: 'DELETE',
    path: '/accounts/{account_id}/env/{key}',
    tags: ['environmentVariables'],
    summary: 'Delete an environment variable',
    description: 'Deletes an environment variable',
    successStatus: 204,
    successDescription: 'No Content (success)',
  })
  .input(v.object({ account_id: v.string(), key: v.string(), site_id: v.optional(v.string()) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchAccountsAccountIdEnvKey = os
  .route({
    method: 'PATCH',
    path: '/accounts/{account_id}/env/{key}',
    tags: ['environmentVariables'],
    summary: 'Set a value on an environment variable',
    description: 'Updates or creates a new value for an existing environment variable.',
    successStatus: 201,
    successDescription: 'Created (success)',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteAccountsAccountIdEnvKeyValueId = os
  .route({
    method: 'DELETE',
    path: '/accounts/{account_id}/env/{key}/value/{id}',
    tags: ['environmentVariables'],
    summary: 'Delete an environment variable value',
    description: 'Deletes a specific environment variable value.',
    successStatus: 204,
    successDescription: 'No Content (success)',
  })
  .input(
    v.object({
      account_id: v.string(),
      id: v.string(),
      key: v.string(),
      site_id: v.optional(v.string()),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAccountsTypes = os
  .route({
    method: 'GET',
    path: '/accounts/types',
    tags: ['accountType'],
    summary: 'List plans available for new teams',
  })
  .output(v.array(AccountTypeSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAccounts = os
  .route({
    method: 'GET',
    path: '/accounts',
    tags: ['accountMembership'],
    summary: "List the current user's teams",
  })
  .output(v.array(AccountMembershipSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAccounts = os
  .route({
    method: 'POST',
    path: '/accounts',
    tags: ['accountMembership'],
    summary: 'Create a team',
    successStatus: 201,
  })
  .input(AccountSetupSchema)
  .output(AccountMembershipSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAccountsAccountId = os
  .route({
    method: 'GET',
    path: '/accounts/{account_id}',
    tags: ['accountMembership'],
    summary: 'Get a team',
  })
  .input(v.object({ account_id: v.string() }))
  .output(AccountMembershipSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putAccountsAccountId = os
  .route({
    method: 'PUT',
    path: '/accounts/{account_id}',
    tags: ['accountMembership'],
    summary: 'Update a team',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteAccountsAccountId = os
  .route({
    method: 'DELETE',
    path: '/accounts/{account_id}',
    tags: ['accountMembership'],
    summary: 'Cancel a team',
    successStatus: 204,
    successDescription: 'Not Content',
  })
  .input(v.object({ account_id: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAccountsAccountIdAudit = os
  .route({
    method: 'GET',
    path: '/accounts/{account_id}/audit',
    tags: ['auditLog'],
    summary: "List a team's audit log events",
  })
  .input(
    v.object({
      account_id: v.string(),
      query: v.optional(v.string()),
      log_type: v.optional(v.string()),
      page: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      ),
      per_page: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      ),
    }),
  )
  .output(v.array(AuditLogSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAccountsAccountIdAiGatewayToken = os
  .route({
    method: 'GET',
    path: '/accounts/{account_id}/ai-gateway/token',
    tags: ['aiGateway'],
    summary: "Get a team's AI Gateway token",
    description: 'Returns an AI Gateway token scoped to an account',
    successDescription: 'AI Gateway token for the account',
  })
  .input(v.object({ account_id: v.string() }))
  .output(AiGatewayTokenSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
