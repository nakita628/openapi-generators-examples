import { os } from '@orpc/server'
import { type } from 'arktype'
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
  .output(type(LicenseSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })
