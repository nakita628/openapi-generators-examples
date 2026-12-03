import { os } from '@orpc/server'
import { MeSchema } from '../components'

export const getMe = os
  .route({
    method: 'GET',
    path: '/me',
    tags: ['tokens'],
    summary: 'Get token details',
    successDescription: 'Token details',
  })
  .output(MeSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
