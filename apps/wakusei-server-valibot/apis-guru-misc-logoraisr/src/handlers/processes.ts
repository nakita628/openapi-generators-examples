import { os } from '@orpc/server'
import { ProcessSchema } from '../components'

export const getProcesses = os
  .route({
    method: 'GET',
    path: '/processes/',
    tags: ['processes'],
    summary: 'Get process list.',
    description: 'This GET-Method lists all on logoraisr available processes.',
  })
  .output(ProcessSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
