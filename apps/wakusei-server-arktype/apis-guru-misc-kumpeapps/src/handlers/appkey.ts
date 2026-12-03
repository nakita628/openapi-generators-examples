import { os } from '@orpc/server'
import { type } from 'arktype'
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
    type({
      username: type('string'),
      password: type('string'),
      supportsYubikey: type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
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
  .input(type({ app_key: type('string') }))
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
  .input(type({ app_key: type('string'), 'comments?': type('string') }))
  .output(InlineResponse202Schema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
