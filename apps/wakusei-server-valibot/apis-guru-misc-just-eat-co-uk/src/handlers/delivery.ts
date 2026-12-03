import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      restaurantReference: v.string(),
      toLat: v.optional(v.string()),
      toLon: v.optional(v.string()),
      toPostcode: v.optional(v.string()),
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
    v.partial(
      v.object({
        'delivery-pool-id': v.partial(
          v.object({
            name: v.pipe(
              v.string(),
              v.description('The name of the pool, used by operations teams, in reports, etc.'),
            ),
            restaurants: v.pipe(
              v.array(v.number()),
              v.description('A list of Just Eat restaurant ids served by the delivery pool.'),
            ),
          }),
        ),
      }),
    ),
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
  .input(v.object({ deliveryPoolId: v.string() }))
  .output(
    v.partial(
      v.object({
        name: v.pipe(
          v.string(),
          v.description('The name of the pool, used by operations teams, in reports, etc.'),
        ),
        restaurants: v.pipe(
          v.array(v.number()),
          v.description('A list of Just Eat restaurant ids served by the delivery pool.'),
        ),
      }),
    ),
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
    v.object({
      deliveryPoolId: v.string(),
      name: v.pipe(
        v.string(),
        v.description('The name of the pool, used by operations teams, in reports, etc.'),
      ),
      restaurants: v.optional(
        v.pipe(
          v.array(v.number()),
          v.description('A list of Just Eat restaurant ids served by the delivery pool.'),
        ),
      ),
    }),
  )
  .output(
    v.partial(
      v.object({
        name: v.pipe(
          v.string(),
          v.description('The name of the pool, used by operations teams, in reports, etc.'),
        ),
        restaurants: v.pipe(
          v.array(v.number()),
          v.description('A list of Just Eat restaurant ids served by the delivery pool.'),
        ),
      }),
    ),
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
  .input(v.object({ deliveryPoolId: v.string() }))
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
    v.object({
      deliveryPoolId: v.string(),
      name: v.optional(
        v.pipe(
          v.string(),
          v.description('The name of the pool, used by operations teams, in reports, etc.'),
        ),
      ),
      restaurants: v.optional(
        v.pipe(
          v.array(v.number()),
          v.description('A list of Just Eat restaurant ids served by the delivery pool.'),
        ),
      ),
    }),
  )
  .output(
    v.partial(
      v.object({
        name: v.pipe(
          v.string(),
          v.description('The name of the pool, used by operations teams, in reports, etc.'),
        ),
        restaurants: v.pipe(
          v.array(v.number()),
          v.description('A list of Just Eat restaurant ids served by the delivery pool.'),
        ),
      }),
    ),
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
  .input(v.object({ deliveryPoolId: v.string() }))
  .output(
    v.partial(
      v.object({ bestGuess: v.pipe(v.string(), v.description('Your best estimation (hh:mm:ss)')) }),
    ),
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
    v.object({
      deliveryPoolId: v.string(),
      bestGuess: v.optional(v.pipe(v.string(), v.description('Your best estimation (hh:mm:ss)'))),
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
    v.object({
      deliveryPoolId: v.string(),
      friday: v.object({
        closed: v.optional(
          v.pipe(v.boolean(), v.description('true if the pool is closed for the day')),
        ),
        poolTimes: v.pipe(
          v.array(
            v.object({
              endTime: v.pipe(v.string(), v.description('pool end time for Friday (HH:mm)')),
              startTime: v.pipe(v.string(), v.description('pool start time for Friday (HH:mm)')),
            }),
          ),
          v.description('pool start and end times for the day'),
        ),
      }),
      monday: v.object({
        closed: v.optional(
          v.pipe(v.boolean(), v.description('true if the pool is closed for the day')),
        ),
        poolTimes: v.pipe(
          v.array(
            v.object({
              endTime: v.pipe(v.string(), v.description('pool end time for Monday (HH:mm)')),
              startTime: v.pipe(v.string(), v.description('pool start time for Monday (HH:mm)')),
            }),
          ),
          v.description('pool start and end times for the day'),
        ),
      }),
      saturday: v.object({
        closed: v.optional(
          v.pipe(v.boolean(), v.description('true if the pool is closed for the day')),
        ),
        poolTimes: v.pipe(
          v.array(
            v.object({
              endTime: v.pipe(v.string(), v.description('pool end time for Saturday (HH:mm)')),
              startTime: v.pipe(v.string(), v.description('pool start time for Saturday (HH:mm)')),
            }),
          ),
          v.description('pool start and end times for the day'),
        ),
      }),
      sunday: v.object({
        closed: v.optional(
          v.pipe(v.boolean(), v.description('true if the pool is closed for the day')),
        ),
        poolTimes: v.pipe(
          v.array(
            v.object({
              endTime: v.pipe(v.string(), v.description('pool end time for Sunday (HH:mm)')),
              startTime: v.pipe(v.string(), v.description('pool start time for Sunday (HH:mm)')),
            }),
          ),
          v.description('pool start and end times for the day'),
        ),
      }),
      thursday: v.object({
        closed: v.optional(
          v.pipe(v.boolean(), v.description('true if the pool is closed for the day')),
        ),
        poolTimes: v.pipe(
          v.array(
            v.object({
              endTime: v.pipe(v.string(), v.description('pool end time for Thursday (HH:mm)')),
              startTime: v.pipe(v.string(), v.description('pool start time for Thursday (HH:mm)')),
            }),
          ),
          v.description('pool start and end times for the day'),
        ),
      }),
      tuesday: v.object({
        closed: v.optional(
          v.pipe(v.boolean(), v.description('true if the pool is closed for the day')),
        ),
        poolTimes: v.pipe(
          v.array(
            v.object({
              endTime: v.pipe(v.string(), v.description('pool end time for Tuesday (HH:mm)')),
              startTime: v.pipe(v.string(), v.description('pool start time for Tuesday (HH:mm)')),
            }),
          ),
          v.description('pool start and end times for the day'),
        ),
      }),
      wednesday: v.object({
        closed: v.optional(
          v.pipe(v.boolean(), v.description('true if the pool is closed for the day')),
        ),
        poolTimes: v.pipe(
          v.array(
            v.object({
              endTime: v.pipe(v.string(), v.description('pool end time for Wednesday (HH:mm)')),
              startTime: v.pipe(v.string(), v.description('pool start time for Wednesday (HH:mm)')),
            }),
          ),
          v.description('pool start and end times for the day'),
        ),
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
  .input(v.object({ deliveryPoolId: v.string() }))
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
    v.object({
      deliveryPoolId: v.string(),
      restaurants: v.optional(
        v.pipe(
          v.array(v.number()),
          v.description('A list of Just Eat restaurant ids served by the delivery pool.'),
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
