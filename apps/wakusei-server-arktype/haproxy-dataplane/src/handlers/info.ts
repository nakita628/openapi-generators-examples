import { os } from '@orpc/server'
import { InfoSchema } from '../components'

export const getInfo = os
  .route({
    method: 'GET',
    path: '/info',
    tags: ['Information'],
    summary: 'Return API, hardware and OS information',
    description: 'Return API, hardware and OS information',
    successDescription: 'Success',
  })
  .output(InfoSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
