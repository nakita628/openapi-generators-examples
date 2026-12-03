import { os } from '@orpc/server'
import { DisablePermitRequestSchema, DisablePermitResultSchema } from '../components'

export const postDisablePermit = os
  .route({
    method: 'POST',
    path: '/disablePermit',
    tags: ['General'],
    summary: 'Disable an existing permit.',
    description: 'Disable a permit that was previously linked to a recurringDetailReference.',
    deprecated: true,
    successDescription: 'OK - the request has succeeded.',
  })
  .input(DisablePermitRequestSchema)
  .output(DisablePermitResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
