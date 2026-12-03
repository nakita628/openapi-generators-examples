import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { FareValueSchema, PricePredictionSchema } from '../components'

const t = initTRPC.create()

export const predictRouter = t.router({
  getPredictCarPrice: t.procedure
    .input(
      v.object({
        api_key: v.optional(v.string()),
        vin: v.optional(v.string()),
        car_type: v.picklist(['used', 'new']),
        year: v.optional(v.pipe(v.number(), v.integer())),
        make: v.optional(v.string()),
        model: v.optional(v.string()),
        trim: v.optional(v.string()),
        is_certified: v.optional(v.boolean()),
        carfax_1_owner: v.optional(v.boolean()),
        carfax_clean_title: v.optional(v.boolean()),
        base_exterior_color: v.optional(v.string()),
        base_interior_color: v.optional(v.string()),
        transmission: v.optional(v.picklist(['Manual', 'Automatic'])),
        drivetrain: v.optional(v.picklist(['4WD', 'AWD', 'FWD', 'RWD'])),
        engine_size: v.optional(v.number()),
        engine_block: v.optional(v.picklist(['I', 'V', 'H'])),
        cylinders: v.optional(v.pipe(v.number(), v.integer())),
        doors: v.optional(v.pipe(v.number(), v.integer())),
        highway_mpg: v.optional(v.pipe(v.number(), v.integer())),
        city_mpg: v.optional(v.pipe(v.number(), v.integer())),
        latitude: v.optional(v.number()),
        longitude: v.optional(v.number()),
        miles: v.optional(v.pipe(v.number(), v.integer())),
        zip: v.optional(v.string()),
        country: v.optional(v.picklist(['us', 'ca']), 'us'),
      }),
    )
    .output(PricePredictionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPredictCarUkFmv: t.procedure
    .input(
      v.partial(
        v.object({
          api_key: v.string(),
          vrm: v.string(),
          year: v.pipe(v.number(), v.integer()),
          make: v.string(),
          model: v.string(),
          variant: v.string(),
          miles: v.pipe(v.number(), v.integer()),
          postal_code: v.string(),
          radius: v.pipe(v.number(), v.integer()),
        }),
      ),
    )
    .output(FareValueSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPredictCarUkPrice: t.procedure
    .input(
      v.partial(
        v.object({
          api_key: v.string(),
          vrm: v.string(),
          year: v.pipe(v.number(), v.integer()),
          make: v.string(),
          model: v.string(),
          trim: v.string(),
          base_exterior_color: v.string(),
          transmission: v.picklist(['Manual', 'Automatic']),
          drivetrain: v.string(),
          engine_size: v.number(),
          cylinders: v.pipe(v.number(), v.integer()),
          doors: v.pipe(v.number(), v.integer()),
          fuel_type: v.string(),
          highway_mpg: v.number(),
          city_mpg: v.number(),
          combined_mpg: v.number(),
          latitude: v.number(),
          longitude: v.number(),
          miles: v.pipe(v.number(), v.integer()),
          zip: v.string(),
        }),
      ),
    )
    .output(PricePredictionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
