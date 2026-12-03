import { os } from '@orpc/server'

export const putCircular = os
  .route({ method: 'PUT', path: '/circular', successDescription: 'Successfully processed.' })
  .handler(async ({ input }) => { throw new Error('Not implemented') })
