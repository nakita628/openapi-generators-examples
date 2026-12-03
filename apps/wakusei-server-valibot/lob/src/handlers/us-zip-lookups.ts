import { os } from '@orpc/server'
import { Zip5Schema, ZipSchema } from '../components'

export const postUsZipLookups = os
  .route({
    method: 'POST',
    path: '/us_zip_lookups',
    tags: ['Zip Lookups'],
    summary: 'Lookups',
    description: 'Returns information about a ZIP code',
    successDescription: 'Returns a zip lookup object if a valid zip was provided.',
  })
  .input(Zip5Schema)
  .output(ZipSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
