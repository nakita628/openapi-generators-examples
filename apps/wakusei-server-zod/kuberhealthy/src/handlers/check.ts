import { os } from '@orpc/server'
import { ReportSchema } from '../components'

export const postCheck = os
  .route({
    method: 'POST',
    path: '/check',
    summary: 'Report an external check result',
    successDescription: 'Report accepted',
  })
  .input(ReportSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
