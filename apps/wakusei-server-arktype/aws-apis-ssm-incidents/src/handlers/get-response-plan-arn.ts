import { os } from '@orpc/server'
import { type } from 'arktype'
import { GetResponsePlanOutputSchema } from '../components'

export const getGetResponsePlanArn = os
  .route({
    method: 'GET',
    path: '/getResponsePlan#arn',
    description: 'Retrieves the details of the specified response plan.',
    successDescription: 'Success',
  })
  .input(
    type({
      arn: type('string')
        .and(/^arn:aws(-cn|-us-gov)?:[a-z0-9-]*:[a-z0-9-]*:([0-9]{12})?:.+$/)
        .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
        .narrow((data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters')),
    }),
  )
  .output(GetResponsePlanOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
