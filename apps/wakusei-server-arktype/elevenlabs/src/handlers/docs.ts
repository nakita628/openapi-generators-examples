import { os } from '@orpc/server'
import { type } from 'arktype'

export const getDocs = os
  .route({
    method: 'GET',
    path: '/docs',
    summary: 'Redirect To Mintlify',
    successDescription: 'Successful Response',
  })
  .output(type('unknown'))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
