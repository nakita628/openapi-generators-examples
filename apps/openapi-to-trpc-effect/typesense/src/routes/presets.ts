import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  MultiSearchSearchesParameterSchema,
  PresetDeleteSchemaSchema,
  PresetSchemaSchema,
  PresetsRetrieveSchemaSchema,
  SearchParametersSchema,
} from '../components'

const t = initTRPC.create()

export const presetsRouter = t.router({
  getPresets: t.procedure
    .output(Schema.toStandardSchemaV1(PresetsRetrieveSchemaSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPresetsPresetId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ presetId: Schema.String })))
    .output(Schema.toStandardSchemaV1(PresetSchemaSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putPresetsPresetId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          presetId: Schema.String,
          value: Schema.Union([SearchParametersSchema, MultiSearchSearchesParameterSchema]),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PresetSchemaSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deletePresetsPresetId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ presetId: Schema.String })))
    .output(Schema.toStandardSchemaV1(PresetDeleteSchemaSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
