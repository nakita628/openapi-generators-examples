import { os } from '@orpc/server'

export const postXmltojson = os
  .route({ method: 'POST', path: '/xmltojson' })
  .handler(async ({ input }) => { throw new Error('Not implemented') })
