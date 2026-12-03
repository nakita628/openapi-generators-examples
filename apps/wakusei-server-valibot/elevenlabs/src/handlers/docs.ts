import { os } from '@orpc/server'
import * as v from 'valibot'

export const getDocs = os
  .route({
    method: 'GET',
    path: '/docs',
    summary: 'Redirect To Mintlify',
    successDescription: 'Successful Response',
  })
  .output(v.any())
  .handler(async ({ input }) => { throw new Error('Not implemented') })
