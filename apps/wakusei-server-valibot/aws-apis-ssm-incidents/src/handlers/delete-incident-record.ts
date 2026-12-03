import { os } from '@orpc/server'
import * as v from 'valibot'
import { DeleteIncidentRecordOutputSchema } from '../components'

export const postDeleteIncidentRecord = os
  .route({
    method: 'POST',
    path: '/deleteIncidentRecord',
    description: 'Delete an incident record from Incident Manager. ',
    successStatus: 204,
    successDescription: 'Success',
  })
  .input(
    v.object({
      arn: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^arn:aws(-cn|-us-gov)?:[a-z0-9-]*:[a-z0-9-]*:([0-9]{12})?:.+$/),
          v.minCodePoints(0),
          v.maxCodePoints(1000),
        ),
        v.description('The Amazon Resource Name (ARN) of the incident record you are deleting.'),
      ),
    }),
  )
  .output(DeleteIncidentRecordOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
