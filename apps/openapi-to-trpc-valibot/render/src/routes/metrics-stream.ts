import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const metricsStreamRouter = t.router({
  getMetricsStreamOwnerId: t.procedure
    .input(v.object({ ownerId: v.string() }))
    .output(Paths1metricsStream1OwnerIdPutResponses200ContentApplication1jsonSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putMetricsStreamOwnerId: t.procedure
    .input(
      v.object({
        ownerId: v.string(),
        provider: v.optional(
          v.pipe(
            v.picklist([
              'BETTER_STACK',
              'GRAFANA',
              'DATADOG',
              'NEW_RELIC',
              'HONEYCOMB',
              'SIGNOZ',
              'GROUNDCOVER',
              'LOGFIRE',
              'CUSTOM',
            ]),
            v.description('Provider to send metrics to'),
          ),
        ),
        url: v.optional(v.pipe(v.string(), v.description('The endpoint URL to stream metrics to'))),
        token: v.optional(
          v.pipe(v.string(), v.description('Authentication token for the metrics stream')),
        ),
      }),
    )
    .output(
      v.object({
        ownerId: v.pipe(v.string(), v.description('The ID of the owner')),
        provider: v.lazy(
          () =>
            Paths1metricsStream1OwnerIdPutRequestBodyContentApplication1jsonSchemaPropertiesProvider,
        ),
        url: v.pipe(v.string(), v.description('The endpoint URL to stream metrics to')),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteMetricsStreamOwnerId: t.procedure.input(v.object({ ownerId: v.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
