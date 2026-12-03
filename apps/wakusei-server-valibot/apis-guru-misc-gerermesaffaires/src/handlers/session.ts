import { os } from '@orpc/server'
import { SessionSchema } from '../components'

export const getSession = os
  .route({
    method: 'GET',
    path: '/session',
    description: 'Returns member id of user logged',
    successDescription: 'A session',
  })
  .output(SessionSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
