import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'

const t = initTRPC.create()

export const dbaasIntegrationSettingsRouter = t.router({
  getDbaasIntegrationSettingsIntegrationTypeSourceTypeDestType: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'integration-type': Schema.String,
          'source-type': Schema.String,
          'dest-type': Schema.String,
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          settings: Schema.optionalKey(
            Schema.Struct({
              properties: Schema.optionalKey(Schema.Struct({})),
              additionalProperties: Schema.optionalKey(Schema.Boolean),
              type: Schema.optionalKey(Schema.String),
              title: Schema.optionalKey(Schema.String),
            }).annotate({
              description:
                'The JSON schema representing the settings for the given integration type, source, and destination service types.',
            }),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
