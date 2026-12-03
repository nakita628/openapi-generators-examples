import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'

const t = initTRPC.create()

export const configRouter = t.router({
  getConfigV1Agents: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'service.name': Schema.String,
          'service.environment': Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Struct({})))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postConfigV1Agents: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          CAPTURE_BODY: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['off'] })),
          service: Schema.Struct({
            environment: Schema.optionalKey(
              Schema.String.annotate({ jsonSchemaExamples: ['all'] }),
            ),
            name: Schema.String.annotate({ jsonSchemaExamples: ['test-service'] }),
          }),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          capture_body: Schema.optionalKey(
            Schema.Literals(['off', 'errors', 'transactions', 'all']).annotate({
              description:
                'For transactions that are HTTP requests, the agent can optionally capture the request body (for example, POST variables). For transactions that are initiated by receiving a message from a message broker, the agent can capture the textual message body.\n',
              jsonSchemaExamples: ['off'],
            }),
          ),
          transaction_max_spans: Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)).annotate({
              description: 'The maximum number of spans that are recorded per transaction.',
              jsonSchemaExamples: [500],
            }),
          ),
          transaction_sample_rate: Schema.optionalKey(
            Schema.Number.check(
              Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
              Schema.isGreaterThanOrEqualTo(0),
              Schema.isLessThanOrEqualTo(1),
            ).annotate({
              description: 'The agent samples transactions at this rate.',
              jsonSchemaExamples: [0.3],
            }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getConfigV1RumAgents: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
