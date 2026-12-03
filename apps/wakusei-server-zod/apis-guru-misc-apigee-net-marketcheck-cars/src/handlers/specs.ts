import { os } from '@orpc/server'
import * as z from 'zod'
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
    z.object({
      api_key: z.string().exactOptional(),
      field: z.enum([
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
      input: z.string(),
      year: z.string().min(4).exactOptional(),
      make: z.string().exactOptional(),
      model: z.string().exactOptional(),
      trim: z.string().exactOptional(),
      body_type: z.string().exactOptional(),
      body_subtype: z.string().exactOptional(),
      vehicle_type: z.string().exactOptional(),
      transmission: z.string().exactOptional(),
      drivetrain: z.string().exactOptional(),
      fuel_type: z.string().exactOptional(),
      engine: z.string().exactOptional(),
      engine_size: z.string().exactOptional(),
      engine_block: z.string().exactOptional(),
      ignore_case: z.stringbool().default(true).exactOptional(),
      facet_min_count: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        )
        .default(1)
        .exactOptional(),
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
    z.object({
      api_key: z.string().exactOptional(),
      field: z.string(),
      year: z.string().min(4).exactOptional(),
      make: z.string().exactOptional(),
      model: z.string().exactOptional(),
      trim: z.string().exactOptional(),
      body_type: z.string().exactOptional(),
      body_subtype: z.string().exactOptional(),
      vehicle_type: z.string().exactOptional(),
      transmission: z.string().exactOptional(),
      drivetrain: z.string().exactOptional(),
      fuel_type: z.string().exactOptional(),
      engine: z.string().exactOptional(),
      engine_size: z.string().exactOptional(),
      engine_block: z.string().exactOptional(),
    }),
  )
  .output(SpecsAutoCompleteResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
