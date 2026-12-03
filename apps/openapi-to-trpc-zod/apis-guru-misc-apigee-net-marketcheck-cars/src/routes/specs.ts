import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { SpecsAutoCompleteResponseSchema } from '../components'

const t = initTRPC.create()

export const specsRouter = t.router({
  getSpecsCarAutoComplete: t.procedure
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
        ignore_case: z.boolean().default(true).exactOptional(),
        facet_min_count: z.number().default(1).exactOptional(),
      }),
    )
    .output(SpecsAutoCompleteResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSpecsCarTerms: t.procedure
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
