import { os } from '@orpc/server'
import { OperatingSystemListSchema } from '../components'

export const getOperatingSystemVersions = os
  .route({
    method: 'GET',
    path: '/operating-system-versions',
    tags: ['OperatingSystems'],
    summary: 'Retrieve all operating system versions',
    description: 'Provides a listing of available operating system versions.',
    successDescription: 'ok',
  })
  .output(OperatingSystemListSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
