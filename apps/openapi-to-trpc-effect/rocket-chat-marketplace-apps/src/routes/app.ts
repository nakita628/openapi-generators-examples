import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'

const t = initTRPC.create()

export const appRouter = t.router({
  getAppIdLogs: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.annotate({
            jsonSchemaExamples: ['fc96e832-5472-49e4-aace-1521a7ebeaa6'],
          }),
          method: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['app:construct'] }),
          ),
          logLevel: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['1'] })),
          startDate: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['2025-05-25T06:06:45.954Z'] }),
          ),
          endDate: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['2025-05-25T06:06:45.954Z'] }),
          ),
          offset: Schema.optionalKey(Schema.Number.annotate({ jsonSchemaExamples: [50] })),
          count: Schema.optionalKey(Schema.Number.annotate({ jsonSchemaExamples: [10] })),
          sort: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          offset: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          logs: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                _id: Schema.optionalKey(Schema.String),
                appId: Schema.optionalKey(Schema.String),
                method: Schema.optionalKey(Schema.String),
                entries: Schema.optionalKey(
                  Schema.Array(
                    Schema.Struct({
                      caller: Schema.optionalKey(Schema.String),
                      severity: Schema.optionalKey(Schema.String),
                      method: Schema.optionalKey(Schema.String),
                      timestamp: Schema.optionalKey(Schema.String),
                      args: Schema.optionalKey(Schema.Array(Schema.String)),
                    }),
                  ),
                ),
                startTime: Schema.optionalKey(Schema.String),
                endTime: Schema.optionalKey(Schema.String),
                totalTime: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                _createdAt: Schema.optionalKey(Schema.String),
                instanceId: Schema.optionalKey(Schema.String),
                _updatedAt: Schema.optionalKey(Schema.String),
              }),
            ),
          ),
          count: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          total: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          success: Schema.optionalKey(Schema.Boolean),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
