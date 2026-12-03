import { os } from '@orpc/server'
import * as z from 'zod'
import { GetTimelineEventOutputSchema } from '../components'

export const getGetTimelineEventEventIdIncidentRecordArn = os
  .route({
    method: 'GET',
    path: '/getTimelineEvent#eventId&incidentRecordArn',
    description: 'Retrieves a timeline event based on its ID and incident record.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      eventId: z.string().min(0).max(50),
      incidentRecordArn: z
        .string()
        .regex(/^arn:aws(-cn|-us-gov)?:[a-z0-9-]*:[a-z0-9-]*:([0-9]{12})?:.+$/)
        .min(0)
        .max(1000),
    }),
  )
  .output(GetTimelineEventOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
