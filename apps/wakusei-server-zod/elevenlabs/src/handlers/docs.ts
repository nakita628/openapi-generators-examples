import { os } from '@orpc/server'
import * as z from 'zod'

export const getDocs = os
  .route({
    method: 'GET',
    path: '/docs',
    summary: 'Redirect To Mintlify',
    successDescription: 'Successful Response',
  })
  .output(z.any())
  .handler(async ({ input }) => { throw new Error('Not implemented') })
