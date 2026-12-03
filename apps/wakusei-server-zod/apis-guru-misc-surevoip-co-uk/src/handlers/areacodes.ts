import { os } from '@orpc/server'

export const getAreacodes = os
  .route({ method: 'GET', path: '/areacodes', tags: ['areacodes'], summary: 'List areacodes' })
  .handler(async ({ input }) => { throw new Error('Not implemented') })
