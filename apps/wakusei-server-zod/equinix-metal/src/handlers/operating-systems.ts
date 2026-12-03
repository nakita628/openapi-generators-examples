import { os } from '@orpc/server'
import { OperatingSystemListSchema } from '../components'

export const getOperatingSystems = os
  .route({
    method: 'GET',
    path: '/operating-systems',
    tags: ['OperatingSystems'],
    summary: 'Retrieve all operating systems',
    description:
      'Provides a listing of available operating systems to provision your new device with.',
    successDescription: 'ok',
  })
  .output(OperatingSystemListSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
