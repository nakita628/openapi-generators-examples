import { os } from '@orpc/server'
import * as z from 'zod'
import { ServicepackSchema } from '../components'

export const getServicepacks = os
  .route({
    method: 'GET',
    path: '/servicepacks',
    tags: ['Servicepacks'],
    summary: 'Overview of service packs',
    successDescription: 'Success',
  })
  .output(z.array(ServicepackSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
