import { os } from '@orpc/server'
import { type } from 'arktype'
import { GetIncidentRecordOutputSchema } from '../components'

export const getGetIncidentRecordArn = os
  .route({
    method: 'GET',
    path: '/getIncidentRecord#arn',
    description: 'Returns the details for the specified incident record.',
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
  .output(GetIncidentRecordOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
