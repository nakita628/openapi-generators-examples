import { os } from '@orpc/server'
import { AuthResultSchema } from '../components'

export const getAuth = os
  .route({
    method: 'GET',
    path: '/auth',
    tags: ['auth'],
    description: 'Request a JWT access token using your obono username and password.',
    successDescription:
      'The JWT `accessToken` to use for accessing secured resourced as well as the `registrierkassenUuid` of the corresponding "Registrierkasse".',
  })
  .output(AuthResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
