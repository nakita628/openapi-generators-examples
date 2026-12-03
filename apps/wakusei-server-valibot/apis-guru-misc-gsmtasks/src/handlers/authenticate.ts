import { os } from '@orpc/server'
import { AuthTokenSchema } from '../components'

export const postAuthenticate = os
  .route({ method: 'POST', path: '/authenticate/', tags: ['authenticate'] })
  .input(AuthTokenSchema)
  .output(AuthTokenSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
