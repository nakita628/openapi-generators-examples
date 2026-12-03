import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import {
  CreateDeliveryPoolSchema,
  DeliveryRestaurantslistSchema,
  EstimatedDeliveryTimeSchema,
} from '../components'

const t = initTRPC.create()

export const deliveryRouter = t.router({
  getDeliveryEstimate: t.procedure
    .input(
      v.object({
        restaurantReference: v.string(),
        toLat: v.optional(v.string()),
        toLon: v.optional(v.string()),
        toPostcode: v.optional(v.string()),
      }),
    )
    .output(EstimatedDeliveryTimeSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDeliveryPools: t.procedure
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDeliveryPools: t.procedure.input(CreateDeliveryPoolSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getDeliveryPoolsDeliveryPoolId: t.procedure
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putDeliveryPoolsDeliveryPoolId: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteDeliveryPoolsDeliveryPoolId: t.procedure
    .input(v.object({ deliveryPoolId: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchDeliveryPoolsDeliveryPoolId: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDeliveryPoolsDeliveryPoolIdAvailabilityRelative: t.procedure
    .input(v.object({ deliveryPoolId: v.string() }))
    .output(
      v.partial(
        v.object({
          bestGuess: v.pipe(v.string(), v.description('Your best estimation (hh:mm:ss)')),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putDeliveryPoolsDeliveryPoolIdAvailabilityRelative: t.procedure
    .input(
      v.object({
        deliveryPoolId: v.string(),
        bestGuess: v.optional(v.pipe(v.string(), v.description('Your best estimation (hh:mm:ss)'))),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putDeliveryPoolsDeliveryPoolIdHours: t.procedure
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
                startTime: v.pipe(
                  v.string(),
                  v.description('pool start time for Saturday (HH:mm)'),
                ),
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
                startTime: v.pipe(
                  v.string(),
                  v.description('pool start time for Thursday (HH:mm)'),
                ),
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
                startTime: v.pipe(
                  v.string(),
                  v.description('pool start time for Wednesday (HH:mm)'),
                ),
              }),
            ),
            v.description('pool start and end times for the day'),
          ),
        }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putDeliveryPoolsDeliveryPoolIdRestaurants: t.procedure
    .input(v.object({ deliveryPoolId: v.string() }))
    .output(DeliveryRestaurantslistSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteDeliveryPoolsDeliveryPoolIdRestaurants: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
