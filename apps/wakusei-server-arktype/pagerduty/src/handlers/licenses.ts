import { os } from '@orpc/server'
import { type } from 'arktype'
import { LicenseWithCountsSchema } from '../components'

export const getLicenses = os
  .route({
    method: 'GET',
    path: '/licenses',
    tags: ['Licenses'],
    summary: 'List Licenses',
    description:
      'List the Licenses associated with your Account\n\nScoped OAuth requires: `licenses.read`\n',
    successDescription: 'Licenses associated with your Account',
  })
  .output(type({ 'licenses?': type(LicenseWithCountsSchema).array() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
