import { os } from '@orpc/server'
import { type } from 'arktype'
import { SsoConfigModelGetSchema, SsoConfigModelSchema, SsoModelSchema } from '../components'

export const getSsoConfig = os
  .route({ method: 'GET', path: '/sso/config', tags: ['sso'], successDescription: 'Success' })
  .output(SsoConfigModelGetSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postSsoConfig = os
  .route({ method: 'POST', path: '/sso/config', tags: ['sso'], successDescription: 'Success' })
  .input(SsoConfigModelSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteSsoConfigSsoConfigId = os
  .route({
    method: 'DELETE',
    path: '/sso/config/{sso_config_id}',
    tags: ['sso'],
    summary: 'Get integration attributes',
    description:
      'Return the given integration attributes\n\n**Permission required:** edit_integrations',
    successStatus: 204,
    successDescription: 'No content',
  })
  .input(type({ sso_config_id: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postSsoLogin = os
  .route({ method: 'POST', path: '/sso/login', tags: ['sso'], successDescription: 'Success' })
  .input(SsoModelSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
