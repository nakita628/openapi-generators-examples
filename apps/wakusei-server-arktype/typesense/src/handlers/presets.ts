import { os } from '@orpc/server'
import { type } from 'arktype'
import {
  MultiSearchSearchesParameterSchema,
  PresetDeleteSchemaSchema,
  PresetSchemaSchema,
  PresetsRetrieveSchemaSchema,
  SearchParametersSchema,
} from '../components'

export const getPresets = os
  .route({
    method: 'GET',
    path: '/presets',
    tags: ['presets'],
    summary: 'Retrieves all presets.',
    description: 'Retrieve the details of all presets',
    successDescription: 'Presets fetched.',
  })
  .output(PresetsRetrieveSchemaSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getPresetsPresetId = os
  .route({
    method: 'GET',
    path: '/presets/{presetId}',
    tags: ['presets'],
    summary: 'Retrieves a preset.',
    description: "Retrieve the details of a preset, given it's name.",
    successDescription: 'Preset fetched.',
  })
  .input(type({ presetId: type('string') }))
  .output(PresetSchemaSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putPresetsPresetId = os
  .route({
    method: 'PUT',
    path: '/presets/{presetId}',
    tags: ['presets'],
    summary: 'Upserts a preset.',
    description: 'Create or update an existing preset.',
    successDescription: 'Preset successfully upserted.',
  })
  .input(
    type({
      presetId: type('string'),
      value: type(SearchParametersSchema).or(MultiSearchSearchesParameterSchema),
    }),
  )
  .output(PresetSchemaSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deletePresetsPresetId = os
  .route({
    method: 'DELETE',
    path: '/presets/{presetId}',
    tags: ['presets'],
    summary: 'Delete a preset.',
    description: "Permanently deletes a preset, given it's name.",
    successDescription: 'Preset deleted.',
  })
  .input(type({ presetId: type('string') }))
  .output(PresetDeleteSchemaSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
