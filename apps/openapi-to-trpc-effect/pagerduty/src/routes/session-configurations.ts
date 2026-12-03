import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'

const t = initTRPC.create()

export const sessionConfigurationsRouter = t.router({
  getSessionConfigurations: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ type: Schema.optionalKey(Schema.Literals(['mobile', 'web'])) }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          session_configurations: Schema.Array(
            Schema.Struct({
              type: Schema.Literals(['mobile', 'web']).annotate({
                description: 'The session configuration type (mobile or web)',
                jsonSchemaExamples: ['web'],
              }),
              absolute_session_ttl: Schema.Number.check(
                Schema.isInt(),
                Schema.isGreaterThanOrEqualTo(600),
                Schema.isLessThanOrEqualTo(18144000),
              ).annotate({
                description: 'Absolute session time to live in seconds',
                jsonSchemaExamples: [3600],
              }),
              idle_session_ttl: Schema.Number.check(
                Schema.isInt(),
                Schema.isGreaterThanOrEqualTo(60),
                Schema.isLessThanOrEqualTo(86400),
              ).annotate({
                description: 'Idle session time to live in seconds',
                jsonSchemaExamples: [1800],
              }),
            }),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putSessionConfigurations: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          type: Schema.Literals(['mobile', 'web']),
          session_configuration: Schema.Struct({
            absolute_session_ttl: Schema.Number.check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(600),
              Schema.isLessThanOrEqualTo(18144000),
            ).annotate({
              description: 'Absolute session time to live in seconds',
              jsonSchemaExamples: [3600],
            }),
            idle_session_ttl: Schema.Number.check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(60),
              Schema.isLessThanOrEqualTo(15552000),
            ).annotate({
              description: 'Idle session time to live in seconds',
              jsonSchemaExamples: [600],
            }),
          }),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          session_configurations: Schema.Array(
            Schema.Struct({
              type: Schema.Literals(['mobile', 'web']).annotate({
                description: 'The session configuration type (mobile or web)',
                jsonSchemaExamples: ['web'],
              }),
              absolute_session_ttl: Schema.Number.check(
                Schema.isInt(),
                Schema.isGreaterThanOrEqualTo(600),
                Schema.isLessThanOrEqualTo(18144000),
              ).annotate({
                description: 'Absolute session time to live in seconds',
                jsonSchemaExamples: [3600],
              }),
              idle_session_ttl: Schema.Number.check(
                Schema.isInt(),
                Schema.isGreaterThanOrEqualTo(60),
                Schema.isLessThanOrEqualTo(86400),
              ).annotate({
                description: 'Idle session time to live in seconds',
                jsonSchemaExamples: [1800],
              }),
            }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSessionConfigurations: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ type: Schema.Literals(['mobile', 'web']) })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
