import { os } from '@orpc/server'
import { VmmPingResponseSchema } from '../components'

export const getVmmPing = os
  .route({
    method: 'GET',
    path: '/vmm.ping',
    summary: 'Ping the VMM to check for API server availability',
    successDescription: 'The VMM information',
  })
  .output(VmmPingResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
