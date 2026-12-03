import { os } from '@orpc/server'
import * as z from 'zod'
import { LicenseSchema } from '../components'

export const getLicenses = os
  .route({
    method: 'GET',
    path: '/licenses',
    tags: ['Licenses'],
    summary: 'Retrieve a list of licenses',
    description: 'Retrieve a list of licenses\n',
    successDescription: 'A list of licenses was retrieved successfully',
  })
  .output(z.array(LicenseSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
