import { os } from '@orpc/server'
import { InlineResponse200Schema, RegressionApiBodySchema } from '../components'

export const postRegressionApi = os
  .route({
    method: 'POST',
    path: '/regression/api',
    summary: 'Returns regression analysis.',
    successDescription: 'A JSON array of data',
  })
  .input(RegressionApiBodySchema)
  .output(InlineResponse200Schema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
