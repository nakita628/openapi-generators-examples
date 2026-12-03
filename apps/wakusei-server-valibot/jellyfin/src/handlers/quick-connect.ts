import { os } from '@orpc/server'
import * as v from 'valibot'
import { QuickConnectResultSchema } from '../components'

export const postQuickConnectAuthorize = os
  .route({
    method: 'POST',
    path: '/QuickConnect/Authorize',
    tags: ['Authentication'],
    summary: 'Authorizes a pending quick connect request.',
    successDescription: 'Quick connect result authorized successfully.',
  })
  .input(
    v.object({
      code: v.string(),
      userId: v.optional(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      ),
    }),
  )
  .output(v.boolean())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getQuickConnectConnect = os
  .route({
    method: 'GET',
    path: '/QuickConnect/Connect',
    tags: ['Authentication'],
    summary: 'Attempts to retrieve authentication information.',
    successDescription: 'Quick connect result returned.',
  })
  .input(v.object({ secret: v.string() }))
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
  .output(v.boolean())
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
