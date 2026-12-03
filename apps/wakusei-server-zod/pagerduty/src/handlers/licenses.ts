import { os } from '@orpc/server'
import * as z from 'zod'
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
  .output(z.object({ licenses: z.array(LicenseWithCountsSchema).exactOptional() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
