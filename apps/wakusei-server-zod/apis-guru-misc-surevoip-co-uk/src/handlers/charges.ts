import { os } from '@orpc/server'

export const getCharges = os
  .route({ method: 'GET', path: '/charges', tags: ['charges'], summary: 'List charges' })
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postCharges = os
  .route({
    method: 'POST',
    path: '/charges',
    tags: ['charges'],
    summary: 'Create charges for invoices',
    successStatus: 201,
    successDescription: 'Created,',
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })
