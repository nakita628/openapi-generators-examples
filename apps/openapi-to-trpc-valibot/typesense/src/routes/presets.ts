import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import {
  MultiSearchSearchesParameterSchema,
  PresetDeleteSchemaSchema,
  PresetSchemaSchema,
  PresetsRetrieveSchemaSchema,
  SearchParametersSchema,
} from '../components'

const t = initTRPC.create()

export const presetsRouter = t.router({
  getPresets: t.procedure.output(PresetsRetrieveSchemaSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getPresetsPresetId: t.procedure
    .input(v.object({ presetId: v.string() }))
    .output(PresetSchemaSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putPresetsPresetId: t.procedure
    .input(
      v.object({
        presetId: v.string(),
        value: v.union([SearchParametersSchema, MultiSearchSearchesParameterSchema]),
      }),
    )
    .output(PresetSchemaSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deletePresetsPresetId: t.procedure
    .input(v.object({ presetId: v.string() }))
    .output(PresetDeleteSchemaSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
