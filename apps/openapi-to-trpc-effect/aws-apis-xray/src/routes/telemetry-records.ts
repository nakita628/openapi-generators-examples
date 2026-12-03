import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { PutTelemetryRecordsResultSchema, TelemetryRecordSchema } from '../components'

const t = initTRPC.create()

export const TelemetryRecordsRouter = t.router({
  postTelemetryRecords: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          TelemetryRecords: Schema.Array(TelemetryRecordSchema).annotate({ description: '<p/>' }),
          EC2InstanceId: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 20, {
                expected: 'a string of at most 20 characters',
              }),
            ).annotate({ description: '<p/>' }),
          ),
          Hostname: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 255, {
                expected: 'a string of at most 255 characters',
              }),
            ).annotate({ description: '<p/>' }),
          ),
          ResourceARN: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 500, {
                expected: 'a string of at most 500 characters',
              }),
            ).annotate({ description: '<p/>' }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PutTelemetryRecordsResultSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
