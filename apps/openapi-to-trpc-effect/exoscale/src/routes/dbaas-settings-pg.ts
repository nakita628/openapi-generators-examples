import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'

const t = initTRPC.create()

export const dbaasSettingsPgRouter = t.router({
  getDbaasSettingsPg: t.procedure
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          settings: Schema.optionalKey(
            Schema.Struct({
              pg: Schema.optionalKey(
                Schema.Struct({
                  properties: Schema.optionalKey(Schema.Struct({})),
                  additionalProperties: Schema.optionalKey(Schema.Boolean),
                  type: Schema.optionalKey(Schema.String),
                  title: Schema.optionalKey(Schema.String),
                }).annotate({ description: 'postgresql.conf configuration values' }),
              ),
              pglookout: Schema.optionalKey(
                Schema.Struct({
                  properties: Schema.optionalKey(Schema.Struct({})),
                  additionalProperties: Schema.optionalKey(Schema.Boolean),
                  type: Schema.optionalKey(Schema.String),
                  title: Schema.optionalKey(Schema.String),
                }).annotate({ description: 'PGLookout settings' }),
              ),
              pgbouncer: Schema.optionalKey(
                Schema.Struct({
                  properties: Schema.optionalKey(Schema.Struct({})),
                  additionalProperties: Schema.optionalKey(Schema.Boolean),
                  type: Schema.optionalKey(Schema.String),
                  title: Schema.optionalKey(Schema.String),
                }).annotate({ description: 'PGBouncer connection pooling settings' }),
              ),
              timescaledb: Schema.optionalKey(
                Schema.Struct({
                  properties: Schema.optionalKey(Schema.Struct({})),
                  additionalProperties: Schema.optionalKey(Schema.Boolean),
                  type: Schema.optionalKey(Schema.String),
                  title: Schema.optionalKey(Schema.String),
                }).annotate({ description: 'TimescaleDB extension configuration values' }),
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
