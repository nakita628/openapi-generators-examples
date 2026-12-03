import { os } from '@orpc/server'
import { CreatePermitRequestSchema, CreatePermitResultSchema } from '../components'

export const postCreatePermit = os
  .route({
    method: 'POST',
    path: '/createPermit',
    tags: ['General'],
    summary: 'Create new permits linked to a recurring contract.',
    description:
      'Create permits for a recurring contract, including support for defining restrictions.',
    deprecated: true,
    successDescription: 'OK - the request has succeeded.',
  })
  .input(CreatePermitRequestSchema)
  .output(CreatePermitResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
