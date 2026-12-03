import { os } from '@orpc/server'
import * as z from 'zod'
import { AppClientSchema, AppClientsSchema, PostAppClientsSchema } from '../components'

export const getAppClients = os
  .route({ method: 'GET', path: '/appClients', successDescription: '200 response' })
  .input(
    z.object({ nextToken: z.string().exactOptional(), maxResults: z.string().exactOptional() }),
  )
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
  .input(z.object({ appClientId: z.string() }))
  .output(AppClientSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchAppClientsAppClientId = os
  .route({ method: 'PATCH', path: '/appClients/{appClientId}', successDescription: '200 response' })
  .input(
    z.object({
      appClientId: z.string(),
      defaultLoginUrl: z
        .string()
        .regex(/^http:\/\/localhost.*|^https:\/\/.*/)
        .exactOptional(),
      description: z.string().max(4096).nullable().exactOptional(),
      loginUrls: z.array(z.string().regex(/^http:\/\/localhost.*|^https:\/\/.*/)).exactOptional(),
      name: z.string().max(4096).nullable().exactOptional(),
    }),
  )
  .output(AppClientSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
