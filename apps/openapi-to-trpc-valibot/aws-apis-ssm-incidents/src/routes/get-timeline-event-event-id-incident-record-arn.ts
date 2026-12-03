import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { GetTimelineEventOutputSchema } from '../components'

const t = initTRPC.create()

export const getTimelineEventEventIdIncidentRecordArnRouter = t.router({
  getGetTimelineEventEventIdIncidentRecordArn: t.procedure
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
