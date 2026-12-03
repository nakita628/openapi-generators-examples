import { os } from '@orpc/server'

export const postSubmit = os
  .route({ method: 'POST', path: '/submit', successDescription: 'Great Success!' })
  .handler(async ({ input }) => { throw new Error('Not implemented') })
