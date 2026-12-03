import { os } from '@orpc/server'
import { type } from 'arktype'
import { ServicepackSchema } from '../components'

export const getServicepacks = os
  .route({
    method: 'GET',
    path: '/servicepacks',
    tags: ['Servicepacks'],
    summary: 'Overview of service packs',
    successDescription: 'Success',
  })
  .output(type(ServicepackSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })
