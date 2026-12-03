import { os } from '@orpc/server'
import { type } from 'arktype'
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
    type({
      'api_key?': type('string'),
      field: type(
        "'make' | 'model' | 'trim' | 'body_type' | 'body_subtype' | 'vehicle_type' | 'transmission' | 'drivetrain' | 'fuel_type' | 'engine' | 'engine_size' | 'engine_block'",
      ),
      input: type('string'),
      'year?': type('string').narrow(
        (data, ctx) => [...data].length >= 4 || ctx.mustBe('at least 4 characters'),
      ),
      'make?': type('string'),
      'model?': type('string'),
      'trim?': type('string'),
      'body_type?': type('string'),
      'body_subtype?': type('string'),
      'vehicle_type?': type('string'),
      'transmission?': type('string'),
      'drivetrain?': type('string'),
      'fuel_type?': type('string'),
      'engine?': type('string'),
      'engine_size?': type('string'),
      'engine_block?': type('string'),
      'ignore_case?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'facet_min_count?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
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
    type({
      'api_key?': type('string'),
      field: type('string'),
      'year?': type('string').narrow(
        (data, ctx) => [...data].length >= 4 || ctx.mustBe('at least 4 characters'),
      ),
      'make?': type('string'),
      'model?': type('string'),
      'trim?': type('string'),
      'body_type?': type('string'),
      'body_subtype?': type('string'),
      'vehicle_type?': type('string'),
      'transmission?': type('string'),
      'drivetrain?': type('string'),
      'fuel_type?': type('string'),
      'engine?': type('string'),
      'engine_size?': type('string'),
      'engine_block?': type('string'),
    }),
  )
  .output(SpecsAutoCompleteResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
