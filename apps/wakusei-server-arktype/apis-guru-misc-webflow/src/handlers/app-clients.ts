import { os } from '@orpc/server'
import { type } from 'arktype'
import { AppClientSchema, AppClientsSchema, PostAppClientsSchema } from '../components'

export const getAppClients = os
  .route({ method: 'GET', path: '/appClients', successDescription: '200 response' })
  .input(type({ 'nextToken?': type('string'), 'maxResults?': type('string') }))
  .output(AppClientsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAppClients = os
  .route({ method: 'POST', path: '/appClients', successDescription: '200 response' })
  .input(PostAppClientsSchema)
  .output(AppClientSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteAppClientsAppClientId = os
  .route({
    method: 'DELETE',
    path: '/appClients/{appClientId}',
    successDescription: '200 response',
  })
  .input(type({ appClientId: type('string') }))
  .output(AppClientSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchAppClientsAppClientId = os
  .route({ method: 'PATCH', path: '/appClients/{appClientId}', successDescription: '200 response' })
  .input(
    type({
      appClientId: type('string'),
      'defaultLoginUrl?': type('string').and(/^http:\/\/localhost.*|^https:\/\/.*/),
      'description?': type(
        type('string').narrow(
          (data, ctx) => [...data].length <= 4096 || ctx.mustBe('at most 4096 characters'),
        ),
      ).or('null'),
      'loginUrls?': type(type('string').and(/^http:\/\/localhost.*|^https:\/\/.*/)).array(),
      'name?': type(
        type('string').narrow(
          (data, ctx) => [...data].length <= 4096 || ctx.mustBe('at most 4096 characters'),
        ),
      ).or('null'),
    }),
  )
  .output(AppClientSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
