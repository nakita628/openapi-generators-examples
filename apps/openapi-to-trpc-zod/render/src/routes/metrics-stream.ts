import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const metricsStreamRouter = t.router({
  getMetricsStreamOwnerId: t.procedure
    .input(z.object({ ownerId: z.string() }))
    .output(Paths1metricsStream1OwnerIdPutResponses200ContentApplication1jsonSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putMetricsStreamOwnerId: t.procedure
    .input(
      z.object({
        ownerId: z.string(),
        provider: z
          .enum([
            'BETTER_STACK',
            'GRAFANA',
            'DATADOG',
            'NEW_RELIC',
            'HONEYCOMB',
            'SIGNOZ',
            'GROUNDCOVER',
            'LOGFIRE',
            'CUSTOM',
          ])
          .meta({ description: 'Provider to send metrics to' })
          .exactOptional(),
        url: z
          .string()
          .meta({ description: 'The endpoint URL to stream metrics to' })
          .exactOptional(),
        token: z
          .string()
          .meta({ description: 'Authentication token for the metrics stream' })
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        ownerId: z.string().meta({ description: 'The ID of the owner' }),
        provider: z.lazy(
          () =>
            Paths1metricsStream1OwnerIdPutRequestBodyContentApplication1jsonSchemaPropertiesProvider,
        ),
        url: z.string().meta({ description: 'The endpoint URL to stream metrics to' }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteMetricsStreamOwnerId: t.procedure.input(z.object({ ownerId: z.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
