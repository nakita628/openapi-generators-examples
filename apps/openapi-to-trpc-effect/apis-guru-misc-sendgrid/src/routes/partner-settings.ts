import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { PartnerSettingsNewRelicSchema } from '../components'

const t = initTRPC.create()

export const partnerSettingsRouter = t.router({
  getPartnerSettings: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          limit: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          offset: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          result: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                description: Schema.String.annotate({
                  description: 'A description of this partner setting.',
                }),
                enabled: Schema.Boolean.annotate({
                  description: 'Indicates if this partner setting has been enabled.',
                }),
                name: Schema.String.annotate({ description: 'The name of the partner setting.' }),
                title: Schema.String.annotate({ description: 'The title of the partner.' }),
              }),
            ),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPartnerSettingsNewRelic: t.procedure
    .output(Schema.toStandardSchemaV1(PartnerSettingsNewRelicSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchPartnerSettingsNewRelic: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          enable_subuser_statistics: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'Indicates if your subuser statistics will be sent to your New Relic Dashboard.',
            }),
          ),
          enabled: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'Indicates if this partner setting is enabled.',
            }),
          ),
          license_key: Schema.optionalKey(
            Schema.String.annotate({ description: 'The license key for your New Relic account.' }),
          ),
        }).annotate({
          jsonSchemaExamples: [{ enable_subuser_statistics: true, enabled: true, license_key: '' }],
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PartnerSettingsNewRelicSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
