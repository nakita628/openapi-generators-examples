import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema } from 'effect'
import { SettingThresholdModelGetSchema, ThresholdModelSchema } from '../components'

const t = initTRPC.create()

export const thresholdSettingsRouter = t.router({
  getThresholdSettings: t.procedure
    .output(Schema.toStandardSchemaV1(Schema.Array(SettingThresholdModelGetSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getThresholdSettingsScope: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          scope: Schema.String,
          default: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(SettingThresholdModelGetSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteThresholdSettingsScope: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ scope: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchThresholdSettingsScope: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          scope: Schema.String,
          thresholds: Schema.optionalKey(ThresholdModelSchema),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(SettingThresholdModelGetSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
