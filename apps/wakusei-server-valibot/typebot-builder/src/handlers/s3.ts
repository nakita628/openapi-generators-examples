import { os } from '@orpc/server'
import * as v from 'valibot'

export const getS3PrivateRest = os
  .route({ method: 'GET', path: '/s3/private/{rest}' })
  .input(v.object({ rest: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
