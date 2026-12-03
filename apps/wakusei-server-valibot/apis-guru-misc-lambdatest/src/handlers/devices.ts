import { os } from '@orpc/server'
import * as v from 'valibot'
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
  .input(v.object({ os: v.optional(v.string()) }))
  .output(OsDevicesSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
