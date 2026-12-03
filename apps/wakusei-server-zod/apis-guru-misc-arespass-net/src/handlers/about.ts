import { os } from '@orpc/server'
import * as z from 'zod'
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
  .input(z.object({ outputFormat: z.string().exactOptional() }))
  .output(AboutSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
