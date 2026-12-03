import { os } from '@orpc/server'
import * as v from 'valibot'

export const getPing = os
  .route({
    method: 'GET',
    path: '/ping',
    summary: 'Pong',
    description:
      'Sanity check.\nThis will let the user know that the service is operational.\nAnd this path operation will:\n* show a lifesign',
    successDescription: 'Successful Response',
  })
  .output(v.any())
  .handler(async ({ input }) => { throw new Error('Not implemented') })
