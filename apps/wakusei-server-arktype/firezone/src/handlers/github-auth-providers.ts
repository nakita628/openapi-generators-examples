import { os } from '@orpc/server'
import { type } from 'arktype'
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
  .input(type({ id: type('string') }))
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
    type({
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 100'),
      'page_cursor?': type('string'),
      'name?': type('string'),
    }),
  )
  .output(GitHubAuthProviderListResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
