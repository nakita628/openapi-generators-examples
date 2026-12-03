import { os } from '@orpc/server'
import { type } from 'arktype'
import { EnvVarSchema } from '../components'

export const getApiV1SitesSiteIdEnv = os
  .route({
    method: 'GET',
    path: '/api/v1/sites/{site_id}/env',
    tags: ['environmentVariables'],
    summary: 'List environment variables for a site',
    description:
      "Returns all environment variables for a site. This convenience method behaves the same as `getEnvVars` but doesn't require an `account_id` as input.",
  })
  .input(
    type({
      site_id: type('string'),
      'context_name?': type(
        "'all' | 'dev' | 'dev-server' | 'branch-deploy' | 'deploy-preview' | 'production'",
      ),
      'scope?': type("'builds' | 'functions' | 'runtime' | 'post_processing'"),
    }),
  )
  .output(type(EnvVarSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })
