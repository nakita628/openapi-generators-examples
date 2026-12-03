import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const dbaasSettingsKafkaRouter = t.router({
  getDbaasSettingsKafka: t.procedure
    .output(
      v.partial(
        v.object({
          settings: v.partial(
            v.object({
              kafka: v.pipe(
                v.partial(
                  v.object({
                    properties: v.object({}),
                    additionalProperties: v.boolean(),
                    type: v.string(),
                    title: v.string(),
                  }),
                ),
                v.description('Kafka broker configuration values'),
              ),
              'kafka-connect': v.pipe(
                v.partial(
                  v.object({
                    properties: v.object({}),
                    additionalProperties: v.boolean(),
                    type: v.string(),
                    title: v.string(),
                  }),
                ),
                v.description('Kafka Connect configuration values'),
              ),
              'kafka-rest': v.pipe(
                v.partial(
                  v.object({
                    properties: v.object({}),
                    additionalProperties: v.boolean(),
                    type: v.string(),
                    title: v.string(),
                  }),
                ),
                v.description('Kafka REST configuration'),
              ),
              'schema-registry': v.pipe(
                v.partial(
                  v.object({
                    properties: v.object({}),
                    additionalProperties: v.boolean(),
                    type: v.string(),
                    title: v.string(),
                  }),
                ),
                v.description('Schema Registry configuration'),
              ),
            }),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
