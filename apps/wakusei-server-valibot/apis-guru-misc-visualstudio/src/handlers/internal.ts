import { os } from '@orpc/server'
import * as v from 'valibot'

export const getInternalNetmonCorrelation = os
  .route({
    method: 'GET',
    path: '/internal/Netmon/correlation',
    tags: ['Netmon'],
    successDescription: 'Success',
  })
  .input(v.object({ macAddress: v.optional(v.string()) }))
  .output(v.string())
  .handler(async ({ input }) => { throw new Error('Not implemented') })
