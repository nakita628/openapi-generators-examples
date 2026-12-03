import { os } from '@orpc/server'
import { type } from 'arktype'
import { GetTimelineEventOutputSchema } from '../components'

export const getGetTimelineEventEventIdIncidentRecordArn = os
  .route({
    method: 'GET',
    path: '/getTimelineEvent#eventId&incidentRecordArn',
    description: 'Retrieves a timeline event based on its ID and incident record.',
    successDescription: 'Success',
  })
  .input(
    type({
      eventId: type('string')
        .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
        .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters')),
      incidentRecordArn: type('string')
        .and(/^arn:aws(-cn|-us-gov)?:[a-z0-9-]*:[a-z0-9-]*:([0-9]{12})?:.+$/)
        .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
        .narrow((data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters')),
    }),
  )
  .output(GetTimelineEventOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
