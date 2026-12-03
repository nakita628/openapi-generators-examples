import { os } from '@orpc/server'
import * as v from 'valibot'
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
  .input(
    v.object({
      username: v.string(),
      password: v.string(),
      supportsYubikey: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    }),
  )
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
  .input(v.object({ app_key: v.string() }))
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
  .input(v.object({ app_key: v.string(), comments: v.optional(v.string()) }))
  .output(InlineResponse202Schema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
