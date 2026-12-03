import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const dbaasSettingsKafkaRouter = t.router({
  getDbaasSettingsKafka: t.procedure
    .output(
      z.object({
        settings: z
          .object({
            kafka: z
              .object({
                properties: z.object({}).exactOptional(),
                additionalProperties: z.boolean().exactOptional(),
                type: z.string().exactOptional(),
                title: z.string().exactOptional(),
              })
              .meta({ description: 'Kafka broker configuration values' })
              .exactOptional(),
            'kafka-connect': z
              .object({
                properties: z.object({}).exactOptional(),
                additionalProperties: z.boolean().exactOptional(),
                type: z.string().exactOptional(),
                title: z.string().exactOptional(),
              })
              .meta({ description: 'Kafka Connect configuration values' })
              .exactOptional(),
            'kafka-rest': z
              .object({
                properties: z.object({}).exactOptional(),
                additionalProperties: z.boolean().exactOptional(),
                type: z.string().exactOptional(),
                title: z.string().exactOptional(),
              })
              .meta({ description: 'Kafka REST configuration' })
              .exactOptional(),
            'schema-registry': z
              .object({
                properties: z.object({}).exactOptional(),
                additionalProperties: z.boolean().exactOptional(),
                type: z.string().exactOptional(),
                title: z.string().exactOptional(),
              })
              .meta({ description: 'Schema Registry configuration' })
              .exactOptional(),
          })
          .exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
