import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { GetTimelineEventOutputSchema } from '../components'

const t = initTRPC.create()

export const getTimelineEventEventIdIncidentRecordArnRouter = t.router({
  getGetTimelineEventEventIdIncidentRecordArn: t.procedure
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
