import { oc } from '@orpc/contract'
import { InlineResponse200Schema, RegressionApiBodySchema } from './components'

export const contract = {
  postRegressionApi: oc
    .route({
      method: 'POST',
      path: '/regression/api',
      summary: 'Returns regression analysis.',
      successDescription: 'A JSON array of data',
    })
    .input(RegressionApiBodySchema)
    .output(InlineResponse200Schema),
}
