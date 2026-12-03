import { os } from '@orpc/server'
import { PerfectpdfApiBodySchema } from '../components'

export const postPerfectpdfApi = os
  .route({
    method: 'POST',
    path: '/perfectpdf/api',
    summary: 'Returns PDF document.',
    successDescription: 'Either a PDF document or an error message',
  })
  .input(PerfectpdfApiBodySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
