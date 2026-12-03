import { os } from '@orpc/server'
import { type } from 'arktype'

export const getS3PrivateRest = os
  .route({ method: 'GET', path: '/s3/private/{rest}' })
  .input(type({ rest: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
