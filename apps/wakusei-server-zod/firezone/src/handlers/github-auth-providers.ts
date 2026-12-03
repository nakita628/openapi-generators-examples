import { os } from '@orpc/server'
import * as z from 'zod'
import {
  GitHubAuthProviderListResponseSchema,
  GitHubAuthProviderResponseSchema,
} from '../components'

export const getGithubAuthProvidersId = os
  .route({
    method: 'GET',
    path: '/github_auth_providers/{id}',
    tags: ['GitHub Auth Providers'],
    summary: 'Show GitHub Auth Provider',
    successDescription: 'GitHub Auth Provider Response',
  })
  .input(z.object({ id: z.string() }))
  .output(GitHubAuthProviderResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getGithubAuthProviders = os
  .route({
    method: 'GET',
    path: '/github_auth_providers',
    tags: ['GitHub Auth Providers'],
    summary: 'List GitHub Auth Providers',
    successDescription: 'GitHub Auth Provider Response',
  })
  .input(
    z.object({
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(100),
        )
        .exactOptional(),
      page_cursor: z.string().exactOptional(),
      name: z.string().exactOptional(),
    }),
  )
  .output(GitHubAuthProviderListResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
