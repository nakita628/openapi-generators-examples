import { os } from '@orpc/server'
import * as v from 'valibot'
import { SpecsAutoCompleteResponseSchema } from '../components'

export const getSpecsCarAutoComplete = os
  .route({
    method: 'GET',
    path: '/specs/car/auto-complete',
    tags: ['VIN Decoder API'],
    summary: 'API for auto-completion of inputs based on taxonomy',
    description:
      'Auto-complete the inputs of your end users, not from active set but from taxonomy (decoder database)',
    successDescription: 'Unique terms available in given field for auto completion',
  })
  .input(
    v.object({
      api_key: v.optional(v.string()),
      field: v.picklist([
        'make',
        'model',
        'trim',
        'body_type',
        'body_subtype',
        'vehicle_type',
        'transmission',
        'drivetrain',
        'fuel_type',
        'engine',
        'engine_size',
        'engine_block',
      ]),
      input: v.string(),
      year: v.optional(v.pipe(v.string(), v.minCodePoints(4))),
      make: v.optional(v.string()),
      model: v.optional(v.string()),
      trim: v.optional(v.string()),
      body_type: v.optional(v.string()),
      body_subtype: v.optional(v.string()),
      vehicle_type: v.optional(v.string()),
      transmission: v.optional(v.string()),
      drivetrain: v.optional(v.string()),
      fuel_type: v.optional(v.string()),
      engine: v.optional(v.string()),
      engine_size: v.optional(v.string()),
      engine_block: v.optional(v.string()),
      ignore_case: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
      ),
      facet_min_count: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({ type: 'number' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
            ),
            '1',
          ),
          v.metadata({ default: 1 }),
        ),
      ),
    }),
  )
  .output(SpecsAutoCompleteResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSpecsCarTerms = os
  .route({
    method: 'GET',
    path: '/specs/car/terms',
    tags: ['VIN Decoder API'],
    summary: 'API for getting terms from taxonomy',
    description: 'Facets on taxonomy',
    successDescription: 'List of unique terms for specified fields',
  })
  .input(
    v.object({
      api_key: v.optional(v.string()),
      field: v.string(),
      year: v.optional(v.pipe(v.string(), v.minCodePoints(4))),
      make: v.optional(v.string()),
      model: v.optional(v.string()),
      trim: v.optional(v.string()),
      body_type: v.optional(v.string()),
      body_subtype: v.optional(v.string()),
      vehicle_type: v.optional(v.string()),
      transmission: v.optional(v.string()),
      drivetrain: v.optional(v.string()),
      fuel_type: v.optional(v.string()),
      engine: v.optional(v.string()),
      engine_size: v.optional(v.string()),
      engine_block: v.optional(v.string()),
    }),
  )
  .output(SpecsAutoCompleteResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
