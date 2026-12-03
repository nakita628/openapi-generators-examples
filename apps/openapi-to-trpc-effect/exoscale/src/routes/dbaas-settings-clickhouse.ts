import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'

const t = initTRPC.create()

export const dbaasSettingsClickhouseRouter = t.router({
  getDbaasSettingsClickhouse: t.procedure
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          settings: Schema.optionalKey(
            Schema.Struct({
              clickhouse: Schema.optionalKey(
                Schema.Struct({
                  properties: Schema.optionalKey(Schema.Struct({})),
                  additionalProperties: Schema.optionalKey(Schema.Boolean),
                  type: Schema.optionalKey(Schema.String),
                  title: Schema.optionalKey(Schema.String),
                }).annotate({ description: 'ClickHouse configuration values' }),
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
