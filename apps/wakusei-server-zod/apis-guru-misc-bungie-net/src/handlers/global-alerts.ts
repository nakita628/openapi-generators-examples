import { os } from '@orpc/server'
import * as z from 'zod'

export const getGlobalAlerts = os
  .route({
    method: 'GET',
    path: '/GlobalAlerts/',
    tags: [''],
    description:
      'Gets any active global alert for display in the forum banners, help pages, etc. Usually used for DOC alerts.',
    successDescription:
      'Look at the Response property for more information about the nature of this response',
  })
  .input(z.object({ includestreaming: z.stringbool().exactOptional() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
