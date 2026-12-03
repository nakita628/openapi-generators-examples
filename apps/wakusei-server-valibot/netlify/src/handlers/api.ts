import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      site_id: v.string(),
      context_name: v.optional(
        v.picklist(['all', 'dev', 'dev-server', 'branch-deploy', 'deploy-preview', 'production']),
      ),
      scope: v.optional(v.picklist(['builds', 'functions', 'runtime', 'post_processing'])),
    }),
  )
  .output(v.array(EnvVarSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
