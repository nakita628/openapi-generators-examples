import { os } from '@orpc/server'
import * as v from 'valibot'
import { ServicepackSchema } from '../components'

export const getServicepacks = os
  .route({
    method: 'GET',
    path: '/servicepacks',
    tags: ['Servicepacks'],
    summary: 'Overview of service packs',
    successDescription: 'Success',
  })
  .output(v.array(ServicepackSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
