import { os } from '@orpc/server'
import * as v from 'valibot'
import { AboutSchema } from '../components'

export const getAbout = os
  .route({
    method: 'GET',
    path: '/about',
    summary:
      'Metadata about this API&#58; version number, release date and available languages.\n\nMetadata requests are NOT billed.\n',
    successDescription:
      '**The metadata about this API&#58; version number, release date and available languages.**\n',
  })
  .input(v.object({ outputFormat: v.optional(v.string()) }))
  .output(AboutSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
