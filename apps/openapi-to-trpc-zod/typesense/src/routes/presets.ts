import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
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
    .input(z.object({ presetId: z.string() }))
    .output(PresetSchemaSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putPresetsPresetId: t.procedure
    .input(
      z.object({
        presetId: z.string(),
        value: z.xor([SearchParametersSchema, MultiSearchSearchesParameterSchema]),
      }),
    )
    .output(PresetSchemaSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deletePresetsPresetId: t.procedure
    .input(z.object({ presetId: z.string() }))
    .output(PresetDeleteSchemaSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
