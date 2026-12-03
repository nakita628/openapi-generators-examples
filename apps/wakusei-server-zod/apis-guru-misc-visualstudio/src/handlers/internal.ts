import { os } from '@orpc/server'
import * as z from 'zod'

export const getInternalNetmonCorrelation = os
  .route({
    method: 'GET',
    path: '/internal/Netmon/correlation',
    tags: ['Netmon'],
    successDescription: 'Success',
  })
  .input(z.object({ macAddress: z.string().exactOptional() }))
  .output(z.string())
  .handler(async ({ input }) => { throw new Error('Not implemented') })
