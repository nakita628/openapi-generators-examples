import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { GetTimelineEventOutputSchema } from '../components'

const t = initTRPC.create()

export const getTimelineEventEventIdIncidentRecordArnRouter = t.router({
  getGetTimelineEventEventIdIncidentRecordArn: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          eventId: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 0, {
              expected: 'a string of at least 0 characters',
            }),
            Schema.makeFilter((input) => [...input].length <= 50, {
              expected: 'a string of at most 50 characters',
            }),
          ),
          incidentRecordArn: Schema.String.check(
            Schema.isPattern(/^arn:aws(-cn|-us-gov)?:[a-z0-9-]*:[a-z0-9-]*:([0-9]{12})?:.+$/),
            Schema.makeFilter((input) => [...input].length >= 0, {
              expected: 'a string of at least 0 characters',
            }),
            Schema.makeFilter((input) => [...input].length <= 1000, {
              expected: 'a string of at most 1000 characters',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(GetTimelineEventOutputSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
