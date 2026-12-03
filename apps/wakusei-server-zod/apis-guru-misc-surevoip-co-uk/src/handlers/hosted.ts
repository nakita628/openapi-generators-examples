import { os } from '@orpc/server'

export const getHosted = os
  .route({ method: 'GET', path: '/hosted', tags: ['hosted'], summary: 'List Hosted VoIP domains' })
  .handler(async ({ input }) => { throw new Error('Not implemented') })
