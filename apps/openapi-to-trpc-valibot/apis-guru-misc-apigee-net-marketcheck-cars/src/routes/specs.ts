import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { SpecsAutoCompleteResponseSchema } from '../components'

const t = initTRPC.create()

export const specsRouter = t.router({
  getSpecsCarAutoComplete: t.procedure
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
        ignore_case: v.optional(v.boolean(), true),
        facet_min_count: v.optional(v.number(), 1),
      }),
    )
    .output(SpecsAutoCompleteResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSpecsCarTerms: t.procedure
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
