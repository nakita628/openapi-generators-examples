import { os } from '@orpc/server'
import * as v from 'valibot'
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
  .input(v.object({ id: v.string() }))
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
    v.object({
      limit: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(1),
          v.maxValue(100),
        ),
      ),
      page_cursor: v.optional(v.string()),
      name: v.optional(v.string()),
    }),
  )
  .output(GitHubAuthProviderListResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
