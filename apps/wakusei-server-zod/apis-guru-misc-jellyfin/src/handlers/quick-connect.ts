import { os } from '@orpc/server'
import * as z from 'zod'
import { QuickConnectResultSchema, QuickConnectStateSchema } from '../components'

export const postQuickConnectActivate = os
  .route({
    method: 'POST',
    path: '/QuickConnect/Activate',
    tags: ['QuickConnect'],
    summary: 'Temporarily activates quick connect for five minutes.',
    successStatus: 204,
    successDescription: 'Quick connect has been temporarily activated.',
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postQuickConnectAuthorize = os
  .route({
    method: 'POST',
    path: '/QuickConnect/Authorize',
    tags: ['QuickConnect'],
    summary: 'Authorizes a pending quick connect request.',
    successDescription: 'Quick connect result authorized successfully.',
  })
  .input(z.object({ code: z.string().meta({ description: 'Quick connect code to authorize.' }) }))
  .output(z.boolean())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postQuickConnectAvailable = os
  .route({
    method: 'POST',
    path: '/QuickConnect/Available',
    tags: ['QuickConnect'],
    summary: 'Enables or disables quick connect.',
    successStatus: 204,
    successDescription: 'Quick connect state set successfully.',
  })
  .input(z.object({ status: QuickConnectStateSchema.exactOptional() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getQuickConnectConnect = os
  .route({
    method: 'GET',
    path: '/QuickConnect/Connect',
    tags: ['QuickConnect'],
    summary: 'Attempts to retrieve authentication information.',
    successDescription: 'Quick connect result returned.',
  })
  .input(
    z.object({
      secret: z
        .string()
        .meta({ description: 'Secret previously returned from the Initiate endpoint.' }),
    }),
  )
  .output(QuickConnectResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postQuickConnectDeauthorize = os
  .route({
    method: 'POST',
    path: '/QuickConnect/Deauthorize',
    tags: ['QuickConnect'],
    summary: 'Deauthorize all quick connect devices for the current user.',
    successDescription: 'All quick connect devices were deleted.',
  })
  .output(z.int32())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getQuickConnectInitiate = os
  .route({
    method: 'GET',
    path: '/QuickConnect/Initiate',
    tags: ['QuickConnect'],
    summary: 'Initiate a new quick connect request.',
    successDescription: 'Quick connect request successfully created.',
  })
  .output(QuickConnectResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getQuickConnectStatus = os
  .route({
    method: 'GET',
    path: '/QuickConnect/Status',
    tags: ['QuickConnect'],
    summary: 'Gets the current quick connect state.',
    successDescription: 'Quick connect state returned.',
  })
  .output(QuickConnectStateSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
