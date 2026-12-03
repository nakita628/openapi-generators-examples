import { os } from '@orpc/server'
import { type } from 'arktype'
import { OsDevicesSchema } from '../components'

export const getDevices = os
  .route({
    method: 'GET',
    path: '/devices',
    tags: ['Get Devices'],
    summary: 'Fetch all available device combinations.',
    description: 'Fetch all os devices combinations available on lambdatest platform.',
    successDescription: 'successful operation',
  })
  .input(type({ 'os?': type('string') }))
  .output(OsDevicesSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
