import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  CreateDeliveryPoolSchema,
  DeliveryRestaurantslistSchema,
  EstimatedDeliveryTimeSchema,
} from '../components'

const t = initTRPC.create()

export const deliveryRouter = t.router({
  getDeliveryEstimate: t.procedure
    .input(
      z.object({
        restaurantReference: z.string(),
        toLat: z.string().exactOptional(),
        toLon: z.string().exactOptional(),
        toPostcode: z.string().exactOptional(),
      }),
    )
    .output(EstimatedDeliveryTimeSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDeliveryPools: t.procedure
    .output(
      z.object({
        'delivery-pool-id': z
          .object({
            name: z
              .string()
              .meta({
                description: 'The name of the pool, used by operations teams, in reports, etc.',
              })
              .exactOptional(),
            restaurants: z
              .array(z.number())
              .meta({
                description: 'A list of Just Eat restaurant ids served by the delivery pool.',
              })
              .exactOptional(),
          })
          .exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDeliveryPools: t.procedure.input(CreateDeliveryPoolSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getDeliveryPoolsDeliveryPoolId: t.procedure
    .input(z.object({ deliveryPoolId: z.string() }))
    .output(
      z.object({
        name: z
          .string()
          .meta({ description: 'The name of the pool, used by operations teams, in reports, etc.' })
          .exactOptional(),
        restaurants: z
          .array(z.number())
          .meta({ description: 'A list of Just Eat restaurant ids served by the delivery pool.' })
          .exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putDeliveryPoolsDeliveryPoolId: t.procedure
    .input(
      z.object({
        deliveryPoolId: z.string(),
        name: z
          .string()
          .meta({
            description: 'The name of the pool, used by operations teams, in reports, etc.',
          }),
        restaurants: z
          .array(z.number())
          .meta({ description: 'A list of Just Eat restaurant ids served by the delivery pool.' })
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        name: z
          .string()
          .meta({ description: 'The name of the pool, used by operations teams, in reports, etc.' })
          .exactOptional(),
        restaurants: z
          .array(z.number())
          .meta({ description: 'A list of Just Eat restaurant ids served by the delivery pool.' })
          .exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteDeliveryPoolsDeliveryPoolId: t.procedure
    .input(z.object({ deliveryPoolId: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchDeliveryPoolsDeliveryPoolId: t.procedure
    .input(
      z.object({
        deliveryPoolId: z.string(),
        name: z
          .string()
          .meta({ description: 'The name of the pool, used by operations teams, in reports, etc.' })
          .exactOptional(),
        restaurants: z
          .array(z.number())
          .meta({ description: 'A list of Just Eat restaurant ids served by the delivery pool.' })
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        name: z
          .string()
          .meta({ description: 'The name of the pool, used by operations teams, in reports, etc.' })
          .exactOptional(),
        restaurants: z
          .array(z.number())
          .meta({ description: 'A list of Just Eat restaurant ids served by the delivery pool.' })
          .exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDeliveryPoolsDeliveryPoolIdAvailabilityRelative: t.procedure
    .input(z.object({ deliveryPoolId: z.string() }))
    .output(
      z.object({
        bestGuess: z
          .string()
          .meta({ description: 'Your best estimation (hh:mm:ss)' })
          .exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putDeliveryPoolsDeliveryPoolIdAvailabilityRelative: t.procedure
    .input(
      z.object({
        deliveryPoolId: z.string(),
        bestGuess: z
          .string()
          .meta({ description: 'Your best estimation (hh:mm:ss)' })
          .exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putDeliveryPoolsDeliveryPoolIdHours: t.procedure
    .input(
      z.object({
        deliveryPoolId: z.string(),
        friday: z.object({
          closed: z
            .boolean()
            .meta({ description: 'true if the pool is closed for the day' })
            .exactOptional(),
          poolTimes: z
            .array(
              z.object({
                endTime: z.string().meta({ description: 'pool end time for Friday (HH:mm)' }),
                startTime: z.string().meta({ description: 'pool start time for Friday (HH:mm)' }),
              }),
            )
            .meta({ description: 'pool start and end times for the day' }),
        }),
        monday: z.object({
          closed: z
            .boolean()
            .meta({ description: 'true if the pool is closed for the day' })
            .exactOptional(),
          poolTimes: z
            .array(
              z.object({
                endTime: z.string().meta({ description: 'pool end time for Monday (HH:mm)' }),
                startTime: z.string().meta({ description: 'pool start time for Monday (HH:mm)' }),
              }),
            )
            .meta({ description: 'pool start and end times for the day' }),
        }),
        saturday: z.object({
          closed: z
            .boolean()
            .meta({ description: 'true if the pool is closed for the day' })
            .exactOptional(),
          poolTimes: z
            .array(
              z.object({
                endTime: z.string().meta({ description: 'pool end time for Saturday (HH:mm)' }),
                startTime: z.string().meta({ description: 'pool start time for Saturday (HH:mm)' }),
              }),
            )
            .meta({ description: 'pool start and end times for the day' }),
        }),
        sunday: z.object({
          closed: z
            .boolean()
            .meta({ description: 'true if the pool is closed for the day' })
            .exactOptional(),
          poolTimes: z
            .array(
              z.object({
                endTime: z.string().meta({ description: 'pool end time for Sunday (HH:mm)' }),
                startTime: z.string().meta({ description: 'pool start time for Sunday (HH:mm)' }),
              }),
            )
            .meta({ description: 'pool start and end times for the day' }),
        }),
        thursday: z.object({
          closed: z
            .boolean()
            .meta({ description: 'true if the pool is closed for the day' })
            .exactOptional(),
          poolTimes: z
            .array(
              z.object({
                endTime: z.string().meta({ description: 'pool end time for Thursday (HH:mm)' }),
                startTime: z.string().meta({ description: 'pool start time for Thursday (HH:mm)' }),
              }),
            )
            .meta({ description: 'pool start and end times for the day' }),
        }),
        tuesday: z.object({
          closed: z
            .boolean()
            .meta({ description: 'true if the pool is closed for the day' })
            .exactOptional(),
          poolTimes: z
            .array(
              z.object({
                endTime: z.string().meta({ description: 'pool end time for Tuesday (HH:mm)' }),
                startTime: z.string().meta({ description: 'pool start time for Tuesday (HH:mm)' }),
              }),
            )
            .meta({ description: 'pool start and end times for the day' }),
        }),
        wednesday: z.object({
          closed: z
            .boolean()
            .meta({ description: 'true if the pool is closed for the day' })
            .exactOptional(),
          poolTimes: z
            .array(
              z.object({
                endTime: z.string().meta({ description: 'pool end time for Wednesday (HH:mm)' }),
                startTime: z
                  .string()
                  .meta({ description: 'pool start time for Wednesday (HH:mm)' }),
              }),
            )
            .meta({ description: 'pool start and end times for the day' }),
        }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putDeliveryPoolsDeliveryPoolIdRestaurants: t.procedure
    .input(z.object({ deliveryPoolId: z.string() }))
    .output(DeliveryRestaurantslistSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteDeliveryPoolsDeliveryPoolIdRestaurants: t.procedure
    .input(
      z.object({
        deliveryPoolId: z.string(),
        restaurants: z
          .array(z.number())
          .meta({ description: 'A list of Just Eat restaurant ids served by the delivery pool.' })
          .exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
