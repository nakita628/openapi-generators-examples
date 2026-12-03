import { os } from '@orpc/server'
import { type } from 'arktype'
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
    type({
      account_id: type('string'),
      'context_name?': type(
        "'all' | 'dev' | 'dev-server' | 'branch-deploy' | 'deploy-preview' | 'production'",
      ),
      'scope?': type("'builds' | 'functions' | 'runtime' | 'post-processing'"),
      'site_id?': type('string'),
    }),
  )
  .output(type(EnvVarSchema).array())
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
  .input(type({ account_id: type('string'), 'site_id?': type('string') }))
  .output(type(EnvVarSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAccountsAccountIdEnvKey = os
  .route({
    method: 'GET',
    path: '/accounts/{account_id}/env/{key}',
    tags: ['environmentVariables'],
    summary: 'Get an environment variable',
    description: 'Returns an individual environment variable.',
  })
  .input(type({ account_id: type('string'), key: type('string'), 'site_id?': type('string') }))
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
    type({
      account_id: type('string'),
      key: type('string'),
      'site_id?': type('string'),
      'scopes?': type("'builds' | 'functions' | 'runtime' | 'post-processing'")
        .array()
        .describe('The scopes that this environment variable is set to (Pro plans and above)'),
      'values?': type(EnvVarValueSchema).array(),
      'is_secret?': type('boolean').describe(
        "Secret values are only readable by code running on Netlify's systems. With secrets, only the local development context values are readable from the UI, API, and CLI. By default, environment variable values are not secret.",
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
  .input(type({ account_id: type('string'), key: type('string'), 'site_id?': type('string') }))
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
    type({
      account_id: type('string'),
      key: type('string'),
      'site_id?': type('string'),
      'context?': type(
        "'all' | 'dev' | 'dev-server' | 'branch-deploy' | 'deploy-preview' | 'production' | 'branch'",
      ).describe(
        'The deploy context in which this value will be used. `dev` refers to local development when running `netlify dev`. `branch` must be provided with a value in `context_parameter`.',
      ),
      'context_parameter?': type('string').describe(
        'An additional parameter for custom branches. Currently, this is used for providing a branch name when `context=branch`.',
      ),
      'value?': type('string').describe("The environment variable's unencrypted value"),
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
    type({
      account_id: type('string'),
      id: type('string'),
      key: type('string'),
      'site_id?': type('string'),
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
  .output(type(AccountTypeSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAccounts = os
  .route({
    method: 'GET',
    path: '/accounts',
    tags: ['accountMembership'],
    summary: "List the current user's teams",
  })
  .output(type(AccountMembershipSchema).array())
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
  .input(type({ account_id: type('string') }))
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
    type({
      account_id: type('string'),
      'name?': type('string'),
      'slug?': type('string'),
      'type_id?': type('string'),
      'extra_seats_block?': type('number.integer'),
      'billing_name?': type('string'),
      'billing_email?': type('string'),
      'billing_details?': type('string'),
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
  .input(type({ account_id: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAccountsAccountIdAudit = os
  .route({
    method: 'GET',
    path: '/accounts/{account_id}/audit',
    tags: ['auditLog'],
    summary: "List a team's audit log events",
  })
  .input(
    type({
      account_id: type('string'),
      'query?': type('string'),
      'log_type?': type('string'),
      'page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'per_page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    }),
  )
  .output(type(AuditLogSchema).array())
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
  .input(type({ account_id: type('string') }))
  .output(AiGatewayTokenSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
