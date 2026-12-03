import { os } from '@orpc/server'
import * as z from 'zod'
import { LicenseSchema } from '../components'

export const getLicenses = os
  .route({
    method: 'GET',
    path: '/licenses',
    tags: ['other'],
    summary: 'Public Licenses',
    description: 'Returns a list of public licenses',
    successDescription: 'OK. An array of licenses',
  })
  .output(z.array(LicenseSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
