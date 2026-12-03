import { os } from '@orpc/server'
import * as z from 'zod'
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
    z.object({
      site_id: z.string(),
      context_name: z
        .enum(['all', 'dev', 'dev-server', 'branch-deploy', 'deploy-preview', 'production'])
        .exactOptional(),
      scope: z.enum(['builds', 'functions', 'runtime', 'post_processing']).exactOptional(),
    }),
  )
  .output(z.array(EnvVarSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
