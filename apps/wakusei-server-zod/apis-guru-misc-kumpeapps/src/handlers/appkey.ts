import { os } from '@orpc/server'
import * as z from 'zod'
import { InlineResponse201Schema, InlineResponse202Schema } from '../components'

export const postAppkey = os
  .route({
    method: 'POST',
    path: '/appkey',
    tags: ['authentication'],
    summary: 'Request app key',
    description: 'Request a new app key by passing username and password for app account',
    deprecated: true,
    successStatus: 201,
    successDescription: 'app key created',
  })
  .input(z.object({ username: z.string(), password: z.string(), supportsYubikey: z.stringbool() }))
  .output(InlineResponse201Schema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putAppkey = os
  .route({
    method: 'PUT',
    path: '/appkey',
    tags: ['authentication'],
    summary: 'Deactivate app key',
    description: 'Pass your app key to deactivate the key',
    deprecated: true,
    successStatus: 202,
    successDescription: 'App key deactivated',
  })
  .input(z.object({ app_key: z.string() }))
  .output(InlineResponse202Schema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchAppkey = os
  .route({
    method: 'PATCH',
    path: '/appkey',
    tags: ['authentication'],
    summary: 'Compromise app key',
    description:
      'Pass an app key to mark it as compromised. This may be submitted by the app owner or a concerned party that has optained the compromised app key.',
    deprecated: true,
    successStatus: 202,
    successDescription: 'App key deactivated',
  })
  .input(z.object({ app_key: z.string(), comments: z.string().exactOptional() }))
  .output(InlineResponse202Schema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
