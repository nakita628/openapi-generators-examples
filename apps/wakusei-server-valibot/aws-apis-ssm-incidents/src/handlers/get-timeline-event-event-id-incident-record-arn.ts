import { os } from '@orpc/server'
import * as v from 'valibot'
import { GetTimelineEventOutputSchema } from '../components'

export const getGetTimelineEventEventIdIncidentRecordArn = os
  .route({
    method: 'GET',
    path: '/getTimelineEvent#eventId&incidentRecordArn',
    description: 'Retrieves a timeline event based on its ID and incident record.',
    successDescription: 'Success',
  })
  .input(
    v.object({
      eventId: v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(50)),
      incidentRecordArn: v.pipe(
        v.string(),
        v.regex(/^arn:aws(-cn|-us-gov)?:[a-z0-9-]*:[a-z0-9-]*:([0-9]{12})?:.+$/),
        v.minCodePoints(0),
        v.maxCodePoints(1000),
      ),
    }),
  )
  .output(GetTimelineEventOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
