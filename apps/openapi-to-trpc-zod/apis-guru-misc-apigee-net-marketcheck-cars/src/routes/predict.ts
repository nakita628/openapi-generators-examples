import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { FareValueSchema, PricePredictionSchema } from '../components'

const t = initTRPC.create()

export const predictRouter = t.router({
  getPredictCarPrice: t.procedure
    .input(
      z.object({
        api_key: z.string().exactOptional(),
        vin: z.string().exactOptional(),
        car_type: z.enum(['used', 'new']),
        year: z.int().exactOptional(),
        make: z.string().exactOptional(),
        model: z.string().exactOptional(),
        trim: z.string().exactOptional(),
        is_certified: z.boolean().exactOptional(),
        carfax_1_owner: z.boolean().exactOptional(),
        carfax_clean_title: z.boolean().exactOptional(),
        base_exterior_color: z.string().exactOptional(),
        base_interior_color: z.string().exactOptional(),
        transmission: z.enum(['Manual', 'Automatic']).exactOptional(),
        drivetrain: z.enum(['4WD', 'AWD', 'FWD', 'RWD']).exactOptional(),
        engine_size: z.number().exactOptional(),
        engine_block: z.enum(['I', 'V', 'H']).exactOptional(),
        cylinders: z.int().exactOptional(),
        doors: z.int().exactOptional(),
        highway_mpg: z.int().exactOptional(),
        city_mpg: z.int().exactOptional(),
        latitude: z.number().exactOptional(),
        longitude: z.number().exactOptional(),
        miles: z.int().exactOptional(),
        zip: z.string().exactOptional(),
        country: z.enum(['us', 'ca']).default('us').exactOptional(),
      }),
    )
    .output(PricePredictionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPredictCarUkFmv: t.procedure
    .input(
      z.object({
        api_key: z.string().exactOptional(),
        vrm: z.string().exactOptional(),
        year: z.int().exactOptional(),
        make: z.string().exactOptional(),
        model: z.string().exactOptional(),
        variant: z.string().exactOptional(),
        miles: z.int().exactOptional(),
        postal_code: z.string().exactOptional(),
        radius: z.int().exactOptional(),
      }),
    )
    .output(FareValueSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPredictCarUkPrice: t.procedure
    .input(
      z.object({
        api_key: z.string().exactOptional(),
        vrm: z.string().exactOptional(),
        year: z.int().exactOptional(),
        make: z.string().exactOptional(),
        model: z.string().exactOptional(),
        trim: z.string().exactOptional(),
        base_exterior_color: z.string().exactOptional(),
        transmission: z.enum(['Manual', 'Automatic']).exactOptional(),
        drivetrain: z.string().exactOptional(),
        engine_size: z.number().exactOptional(),
        cylinders: z.int().exactOptional(),
        doors: z.int().exactOptional(),
        fuel_type: z.string().exactOptional(),
        highway_mpg: z.number().exactOptional(),
        city_mpg: z.number().exactOptional(),
        combined_mpg: z.number().exactOptional(),
        latitude: z.number().exactOptional(),
        longitude: z.number().exactOptional(),
        miles: z.int().exactOptional(),
        zip: z.string().exactOptional(),
      }),
    )
    .output(PricePredictionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
