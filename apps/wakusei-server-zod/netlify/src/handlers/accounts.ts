import { os } from '@orpc/server'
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
  .input(z.object({ account_id: z.string(), site_id: z.string().exactOptional() }))
  .output(z.array(EnvVarSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAccountsAccountIdEnvKey = os
  .route({
    method: 'GET',
    path: '/accounts/{account_id}/env/{key}',
    tags: ['environmentVariables'],
    summary: 'Get an environment variable',
    description: 'Returns an individual environment variable.',
  })
  .input(z.object({ account_id: z.string(), key: z.string(), site_id: z.string().exactOptional() }))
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
    z.object({
      account_id: z.string(),
      key: z.string(),
      site_id: z.string().exactOptional(),
      scopes: z
        .array(z.enum(['builds', 'functions', 'runtime', 'post-processing']))
        .meta({
          description: 'The scopes that this environment variable is set to (Pro plans and above)',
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
  .input(z.object({ account_id: z.string(), key: z.string(), site_id: z.string().exactOptional() }))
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
    z.object({
      account_id: z.string(),
      id: z.string(),
      key: z.string(),
      site_id: z.string().exactOptional(),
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
  .output(z.array(AccountTypeSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAccounts = os
  .route({
    method: 'GET',
    path: '/accounts',
    tags: ['accountMembership'],
    summary: "List the current user's teams",
  })
  .output(z.array(AccountMembershipSchema))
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
  .input(z.object({ account_id: z.string() }))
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
  .input(z.object({ account_id: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAccountsAccountIdAudit = os
  .route({
    method: 'GET',
    path: '/accounts/{account_id}/audit',
    tags: ['auditLog'],
    summary: "List a team's audit log events",
  })
  .input(
    z.object({
      account_id: z.string(),
      query: z.string().exactOptional(),
      log_type: z.string().exactOptional(),
      page: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .exactOptional(),
      per_page: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .exactOptional(),
    }),
  )
  .output(z.array(AuditLogSchema))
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
  .input(z.object({ account_id: z.string() }))
  .output(AiGatewayTokenSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
