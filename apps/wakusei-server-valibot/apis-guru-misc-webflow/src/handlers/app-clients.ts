import { os } from '@orpc/server'
import * as v from 'valibot'
import { AppClientSchema, AppClientsSchema, PostAppClientsSchema } from '../components'

export const getAppClients = os
  .route({ method: 'GET', path: '/appClients', successDescription: '200 response' })
  .input(v.object({ nextToken: v.optional(v.string()), maxResults: v.optional(v.string()) }))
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
  .input(v.object({ appClientId: v.string() }))
  .output(AppClientSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchAppClientsAppClientId = os
  .route({ method: 'PATCH', path: '/appClients/{appClientId}', successDescription: '200 response' })
  .input(
    v.object({
      appClientId: v.string(),
      defaultLoginUrl: v.optional(
        v.pipe(v.string(), v.regex(/^http:\/\/localhost.*|^https:\/\/.*/)),
      ),
      description: v.optional(v.nullable(v.pipe(v.string(), v.maxCodePoints(4096)))),
      loginUrls: v.optional(
        v.array(v.pipe(v.string(), v.regex(/^http:\/\/localhost.*|^https:\/\/.*/))),
      ),
      name: v.optional(v.nullable(v.pipe(v.string(), v.maxCodePoints(4096)))),
    }),
  )
  .output(AppClientSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
