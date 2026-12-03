import { os } from '@orpc/server'
import * as z from 'zod'
import { FareValueSchema, PricePredictionSchema } from '../components'

export const getPredictCarPrice = os
  .route({
    method: 'GET',
    path: '/predict/car/price',
    tags: ['Cars Market API'],
    summary: "Predict car price based on it's specifications",
    description: "Predict car price based on it's specifications",
    successDescription: "Predicted price of the car along with it's specifications",
  })
  .input(
    z.object({
      api_key: z.string().exactOptional(),
      vin: z.string().exactOptional(),
      car_type: z.enum(['used', 'new']),
      year: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      make: z.string().exactOptional(),
      model: z.string().exactOptional(),
      trim: z.string().exactOptional(),
      is_certified: z.stringbool().exactOptional(),
      carfax_1_owner: z.stringbool().exactOptional(),
      carfax_clean_title: z.stringbool().exactOptional(),
      base_exterior_color: z.string().exactOptional(),
      base_interior_color: z.string().exactOptional(),
      transmission: z.enum(['Manual', 'Automatic']).exactOptional(),
      drivetrain: z.enum(['4WD', 'AWD', 'FWD', 'RWD']).exactOptional(),
      engine_size: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        )
        .exactOptional(),
      engine_block: z.enum(['I', 'V', 'H']).exactOptional(),
      cylinders: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      doors: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      highway_mpg: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      city_mpg: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      latitude: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        )
        .exactOptional(),
      longitude: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        )
        .exactOptional(),
      miles: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      zip: z.string().exactOptional(),
      country: z.enum(['us', 'ca']).default('us').exactOptional(),
    }),
  )
  .output(PricePredictionSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getPredictCarUkFmv = os
  .route({
    method: 'GET',
    path: '/predict/car/uk/fmv',
    tags: ['Cars Market API'],
    summary: 'Predict fare value of car for UK based on YMMT & miles',
    description: 'Predict fare value of car for UK based on YMMT & miles',
    successDescription: 'Predict fare value of car for UK based on YMMT & miles',
  })
  .input(
    z.object({
      api_key: z.string().exactOptional(),
      vrm: z.string().exactOptional(),
      year: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      make: z.string().exactOptional(),
      model: z.string().exactOptional(),
      variant: z.string().exactOptional(),
      miles: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      postal_code: z.string().exactOptional(),
      radius: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
    }),
  )
  .output(FareValueSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getPredictCarUkPrice = os
  .route({
    method: 'GET',
    path: '/predict/car/uk/price',
    tags: ['Cars Market API'],
    summary: "Predict car price for UK based on it's specifications",
    description: "Predict car price for UK based on it's specifications",
    successDescription: "Predicted price of the car along with it's specifications",
  })
  .input(
    z.object({
      api_key: z.string().exactOptional(),
      vrm: z.string().exactOptional(),
      year: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      make: z.string().exactOptional(),
      model: z.string().exactOptional(),
      trim: z.string().exactOptional(),
      base_exterior_color: z.string().exactOptional(),
      transmission: z.enum(['Manual', 'Automatic']).exactOptional(),
      drivetrain: z.string().exactOptional(),
      engine_size: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        )
        .exactOptional(),
      cylinders: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      doors: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      fuel_type: z.string().exactOptional(),
      highway_mpg: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        )
        .exactOptional(),
      city_mpg: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        )
        .exactOptional(),
      combined_mpg: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        )
        .exactOptional(),
      latitude: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        )
        .exactOptional(),
      longitude: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        )
        .exactOptional(),
      miles: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      zip: z.string().exactOptional(),
    }),
  )
  .output(PricePredictionSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
