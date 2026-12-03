import { os } from '@orpc/server'
import * as z from 'zod'
import { QuickConnectResultSchema } from '../components'

export const postQuickConnectAuthorize = os
  .route({
    method: 'POST',
    path: '/QuickConnect/Authorize',
    tags: ['Authentication'],
    summary: 'Authorizes a pending quick connect request.',
    successDescription: 'Quick connect result authorized successfully.',
  })
  .input(z.object({ code: z.string(), userId: z.uuid().exactOptional() }))
  .output(z.boolean())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getQuickConnectConnect = os
  .route({
    method: 'GET',
    path: '/QuickConnect/Connect',
    tags: ['Authentication'],
    summary: 'Attempts to retrieve authentication information.',
    successDescription: 'Quick connect result returned.',
  })
  .input(z.object({ secret: z.string() }))
  .output(QuickConnectResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getQuickConnectEnabled = os
  .route({
    method: 'GET',
    path: '/QuickConnect/Enabled',
    tags: ['Authentication'],
    summary: 'Gets the current quick connect state.',
    successDescription: 'Quick connect state returned.',
  })
  .output(z.boolean())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postQuickConnectInitiate = os
  .route({
    method: 'POST',
    path: '/QuickConnect/Initiate',
    tags: ['Authentication'],
    summary: 'Initiate a new quick connect request.',
    successDescription: 'Quick connect request successfully created.',
  })
  .output(QuickConnectResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
