import { os } from '@orpc/server'
import * as z from 'zod'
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
  .input(z.object({ os: z.string().exactOptional() }))
  .output(OsDevicesSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
