import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'

const t = initTRPC.create()

export const metricsStreamRouter = t.router({
  getMetricsStreamOwnerId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ ownerId: Schema.String })))
    .output(
      Schema.toStandardSchemaV1(
        Paths1metricsStream1OwnerIdPutResponses200ContentApplication1jsonSchema,
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putMetricsStreamOwnerId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ownerId: Schema.String,
          provider: Schema.optionalKey(
            Schema.Literals([
              'BETTER_STACK',
              'GRAFANA',
              'DATADOG',
              'NEW_RELIC',
              'HONEYCOMB',
              'SIGNOZ',
              'GROUNDCOVER',
              'LOGFIRE',
              'CUSTOM',
            ]).annotate({ description: 'Provider to send metrics to' }),
          ),
          url: Schema.optionalKey(
            Schema.String.annotate({ description: 'The endpoint URL to stream metrics to' }),
          ),
          token: Schema.optionalKey(
            Schema.String.annotate({ description: 'Authentication token for the metrics stream' }),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ownerId: Schema.String.annotate({ description: 'The ID of the owner' }),
          provider: Schema.suspend(
            () =>
              Paths1metricsStream1OwnerIdPutRequestBodyContentApplication1jsonSchemaPropertiesProvider,
          ),
          url: Schema.String.annotate({ description: 'The endpoint URL to stream metrics to' }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteMetricsStreamOwnerId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ ownerId: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
