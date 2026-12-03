import { os } from '@orpc/server'
import * as v from 'valibot'
import { GetIncidentRecordOutputSchema } from '../components'

export const getGetIncidentRecordArn = os
  .route({
    method: 'GET',
    path: '/getIncidentRecord#arn',
    description: 'Returns the details for the specified incident record.',
    successDescription: 'Success',
  })
  .input(
    v.object({
      arn: v.pipe(
        v.string(),
        v.regex(/^arn:aws(-cn|-us-gov)?:[a-z0-9-]*:[a-z0-9-]*:([0-9]{12})?:.+$/),
        v.minCodePoints(0),
        v.maxCodePoints(1000),
      ),
    }),
  )
  .output(GetIncidentRecordOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
