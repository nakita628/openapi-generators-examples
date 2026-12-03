import { os } from '@orpc/server'
import * as z from 'zod'
import {
  CreateDeliveryPoolSchema,
  DeliveryRestaurantslistSchema,
  EstimatedDeliveryTimeSchema,
} from '../components'

export const getDeliveryEstimate = os
  .route({
    method: 'GET',
    path: '/delivery/estimate',
    tags: ['Order Delivery API', 'publicly-accessible'],
    summary: 'Get delivery estimate',
    description: 'Get delivery estimate',
    deprecated: true,
  })
  .input(
    z.object({
      restaurantReference: z.string(),
      toLat: z.string().exactOptional(),
      toLon: z.string().exactOptional(),
      toPostcode: z.string().exactOptional(),
    }),
  )
  .output(EstimatedDeliveryTimeSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDeliveryPools = os
  .route({
    method: 'GET',
    path: '/delivery/pools',
    tags: ['Delivery Pools API', 'publicly-accessible'],
    summary: 'Get your delivery pools',
    description:
      'A delivery pool is a named group of drivers which deliver food for a set of restaurants.',
  })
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
            .meta({ description: 'A list of Just Eat restaurant ids served by the delivery pool.' })
            .exactOptional(),
        })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postDeliveryPools = os
  .route({
    method: 'POST',
    path: '/delivery/pools',
    tags: ['Delivery Pools API', 'publicly-accessible'],
    summary: 'Create a new delivery pool',
    description:
      'A delivery pool is a named group of drivers which deliver food for a set of restaurants.',
    successStatus: 201,
    successDescription: 'Pool has been created.',
  })
  .input(CreateDeliveryPoolSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDeliveryPoolsDeliveryPoolId = os
  .route({
    method: 'GET',
    path: '/delivery/pools/{deliveryPoolId}',
    tags: ['Delivery Pools API', 'publicly-accessible'],
    summary: 'Get an individual delivery pool',
    description:
      'A delivery pool is a named group of drivers which deliver food for a set of restaurants.',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putDeliveryPoolsDeliveryPoolId = os
  .route({
    method: 'PUT',
    path: '/delivery/pools/{deliveryPoolId}',
    tags: ['Delivery Pools API', 'publicly-accessible'],
    summary: 'Replace an existing delivery pool',
    description: 'Replace an existing delivery pool changing all of its properties',
    successStatus: 202,
    successDescription: 'Pool has been replaced',
  })
  .input(
    z.object({
      deliveryPoolId: z.string(),
      name: z
        .string()
        .meta({ description: 'The name of the pool, used by operations teams, in reports, etc.' }),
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteDeliveryPoolsDeliveryPoolId = os
  .route({
    method: 'DELETE',
    path: '/delivery/pools/{deliveryPoolId}',
    tags: ['Delivery Pools API', 'publicly-accessible'],
    summary: 'Delete a delivery pool',
    description: 'The restaurants will no longer be associated with the pool.',
    successDescription: 'Pool deleted',
  })
  .input(z.object({ deliveryPoolId: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchDeliveryPoolsDeliveryPoolId = os
  .route({
    method: 'PATCH',
    path: '/delivery/pools/{deliveryPoolId}',
    tags: ['Delivery Pools API', 'publicly-accessible'],
    summary: 'Modify a delivery pool',
    description: 'Modify a delivery pool, changing its name, restaurants or both',
    successStatus: 202,
    successDescription: 'Pool has been updated',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDeliveryPoolsDeliveryPoolIdAvailabilityRelative = os
  .route({
    method: 'GET',
    path: '/delivery/pools/{deliveryPoolId}/availability/relative',
    tags: ['Delivery Pools API', 'publicly-accessible'],
    summary: 'Get availability for pickup',
    description:
      'Get the current amount of time it will take a driver to collect a new order from a restaurant in the pool.',
  })
  .input(z.object({ deliveryPoolId: z.string() }))
  .output(
    z.object({
      bestGuess: z
        .string()
        .meta({ description: 'Your best estimation (hh:mm:ss)' })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putDeliveryPoolsDeliveryPoolIdAvailabilityRelative = os
  .route({
    method: 'PUT',
    path: '/delivery/pools/{deliveryPoolId}/availability/relative',
    tags: ['Delivery Pools API', 'publicly-accessible'],
    summary: 'Set availability for pickup',
    description:
      'Set the average amount of time it will take a driver to collect a new order from a restaurant in the pool.',
    successStatus: 202,
    successDescription: 'Update will take effect shortly',
  })
  .input(
    z.object({
      deliveryPoolId: z.string(),
      bestGuess: z
        .string()
        .meta({ description: 'Your best estimation (hh:mm:ss)' })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putDeliveryPoolsDeliveryPoolIdHours = os
  .route({
    method: 'PUT',
    path: '/delivery/pools/{deliveryPoolId}/hours',
    tags: ['Delivery Pools API', 'publicly-accessible'],
    summary: 'Set the delivery pools daily start and end times',
    description:
      'Set the daily start and end times for a pool or set closed flag if the pool does not operate on that day. Start and end times for all days must be provided. Though the API accepts array of start and end times for each day, multiple start and end time for a day are not accepted. If the end time for a day is equal to or before start time, end time will be considered as time for the next day.',
    successDescription: 'Pool hours have been updated',
  })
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
              startTime: z.string().meta({ description: 'pool start time for Wednesday (HH:mm)' }),
            }),
          )
          .meta({ description: 'pool start and end times for the day' }),
      }),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putDeliveryPoolsDeliveryPoolIdRestaurants = os
  .route({
    method: 'PUT',
    path: '/delivery/pools/{deliveryPoolId}/restaurants',
    tags: ['Delivery Pools API', 'publicly-accessible'],
    summary: 'Add restaurants to an existing delivery pool',
    description: 'Add additional restaurants to a delivery pool',
  })
  .input(z.object({ deliveryPoolId: z.string() }))
  .output(DeliveryRestaurantslistSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteDeliveryPoolsDeliveryPoolIdRestaurants = os
  .route({
    method: 'DELETE',
    path: '/delivery/pools/{deliveryPoolId}/restaurants',
    tags: ['Delivery Pools API', 'publicly-accessible'],
    summary: 'Remove restaurants from a delivery pool',
    description: 'Remove restaurants from a delivery pool',
    successDescription: 'Pool has been updated',
  })
  .input(
    z.object({
      deliveryPoolId: z.string(),
      restaurants: z
        .array(z.number())
        .meta({ description: 'A list of Just Eat restaurant ids served by the delivery pool.' })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
