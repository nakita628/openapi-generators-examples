import { os } from '@orpc/server'
import * as z from 'zod'

export const getS3PrivateRest = os
  .route({ method: 'GET', path: '/s3/private/{rest}' })
  .input(z.object({ rest: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
