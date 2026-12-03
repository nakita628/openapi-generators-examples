import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  CreateDeliveryPoolSchema,
  DeliveryRestaurantslistSchema,
  EstimatedDeliveryTimeSchema,
} from '../components'

const t = initTRPC.create()

export const deliveryRouter = t.router({
  getDeliveryEstimate: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          restaurantReference: Schema.String,
          toLat: Schema.optionalKey(Schema.String),
          toLon: Schema.optionalKey(Schema.String),
          toPostcode: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(EstimatedDeliveryTimeSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDeliveryPools: t.procedure
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'delivery-pool-id': Schema.optionalKey(
            Schema.Struct({
              name: Schema.optionalKey(
                Schema.String.annotate({
                  description: 'The name of the pool, used by operations teams, in reports, etc.',
                }),
              ),
              restaurants: Schema.optionalKey(
                Schema.Array(Schema.Number).annotate({
                  description: 'A list of Just Eat restaurant ids served by the delivery pool.',
                }),
              ),
            }),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDeliveryPools: t.procedure
    .input(Schema.toStandardSchemaV1(CreateDeliveryPoolSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDeliveryPoolsDeliveryPoolId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ deliveryPoolId: Schema.String })))
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          name: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The name of the pool, used by operations teams, in reports, etc.',
            }),
          ),
          restaurants: Schema.optionalKey(
            Schema.Array(Schema.Number).annotate({
              description: 'A list of Just Eat restaurant ids served by the delivery pool.',
            }),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putDeliveryPoolsDeliveryPoolId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          deliveryPoolId: Schema.String,
          name: Schema.String.annotate({
            description: 'The name of the pool, used by operations teams, in reports, etc.',
          }),
          restaurants: Schema.optionalKey(
            Schema.Array(Schema.Number).annotate({
              description: 'A list of Just Eat restaurant ids served by the delivery pool.',
            }),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          name: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The name of the pool, used by operations teams, in reports, etc.',
            }),
          ),
          restaurants: Schema.optionalKey(
            Schema.Array(Schema.Number).annotate({
              description: 'A list of Just Eat restaurant ids served by the delivery pool.',
            }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteDeliveryPoolsDeliveryPoolId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ deliveryPoolId: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchDeliveryPoolsDeliveryPoolId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          deliveryPoolId: Schema.String,
          name: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The name of the pool, used by operations teams, in reports, etc.',
            }),
          ),
          restaurants: Schema.optionalKey(
            Schema.Array(Schema.Number).annotate({
              description: 'A list of Just Eat restaurant ids served by the delivery pool.',
            }),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          name: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The name of the pool, used by operations teams, in reports, etc.',
            }),
          ),
          restaurants: Schema.optionalKey(
            Schema.Array(Schema.Number).annotate({
              description: 'A list of Just Eat restaurant ids served by the delivery pool.',
            }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDeliveryPoolsDeliveryPoolIdAvailabilityRelative: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ deliveryPoolId: Schema.String })))
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          bestGuess: Schema.optionalKey(
            Schema.String.annotate({ description: 'Your best estimation (hh:mm:ss)' }),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putDeliveryPoolsDeliveryPoolIdAvailabilityRelative: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          deliveryPoolId: Schema.String,
          bestGuess: Schema.optionalKey(
            Schema.String.annotate({ description: 'Your best estimation (hh:mm:ss)' }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putDeliveryPoolsDeliveryPoolIdHours: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          deliveryPoolId: Schema.String,
          friday: Schema.Struct({
            closed: Schema.optionalKey(
              Schema.Boolean.annotate({ description: 'true if the pool is closed for the day' }),
            ),
            poolTimes: Schema.Array(
              Schema.Struct({
                endTime: Schema.String.annotate({
                  description: 'pool end time for Friday (HH:mm)',
                }),
                startTime: Schema.String.annotate({
                  description: 'pool start time for Friday (HH:mm)',
                }),
              }),
            ).annotate({ description: 'pool start and end times for the day' }),
          }),
          monday: Schema.Struct({
            closed: Schema.optionalKey(
              Schema.Boolean.annotate({ description: 'true if the pool is closed for the day' }),
            ),
            poolTimes: Schema.Array(
              Schema.Struct({
                endTime: Schema.String.annotate({
                  description: 'pool end time for Monday (HH:mm)',
                }),
                startTime: Schema.String.annotate({
                  description: 'pool start time for Monday (HH:mm)',
                }),
              }),
            ).annotate({ description: 'pool start and end times for the day' }),
          }),
          saturday: Schema.Struct({
            closed: Schema.optionalKey(
              Schema.Boolean.annotate({ description: 'true if the pool is closed for the day' }),
            ),
            poolTimes: Schema.Array(
              Schema.Struct({
                endTime: Schema.String.annotate({
                  description: 'pool end time for Saturday (HH:mm)',
                }),
                startTime: Schema.String.annotate({
                  description: 'pool start time for Saturday (HH:mm)',
                }),
              }),
            ).annotate({ description: 'pool start and end times for the day' }),
          }),
          sunday: Schema.Struct({
            closed: Schema.optionalKey(
              Schema.Boolean.annotate({ description: 'true if the pool is closed for the day' }),
            ),
            poolTimes: Schema.Array(
              Schema.Struct({
                endTime: Schema.String.annotate({
                  description: 'pool end time for Sunday (HH:mm)',
                }),
                startTime: Schema.String.annotate({
                  description: 'pool start time for Sunday (HH:mm)',
                }),
              }),
            ).annotate({ description: 'pool start and end times for the day' }),
          }),
          thursday: Schema.Struct({
            closed: Schema.optionalKey(
              Schema.Boolean.annotate({ description: 'true if the pool is closed for the day' }),
            ),
            poolTimes: Schema.Array(
              Schema.Struct({
                endTime: Schema.String.annotate({
                  description: 'pool end time for Thursday (HH:mm)',
                }),
                startTime: Schema.String.annotate({
                  description: 'pool start time for Thursday (HH:mm)',
                }),
              }),
            ).annotate({ description: 'pool start and end times for the day' }),
          }),
          tuesday: Schema.Struct({
            closed: Schema.optionalKey(
              Schema.Boolean.annotate({ description: 'true if the pool is closed for the day' }),
            ),
            poolTimes: Schema.Array(
              Schema.Struct({
                endTime: Schema.String.annotate({
                  description: 'pool end time for Tuesday (HH:mm)',
                }),
                startTime: Schema.String.annotate({
                  description: 'pool start time for Tuesday (HH:mm)',
                }),
              }),
            ).annotate({ description: 'pool start and end times for the day' }),
          }),
          wednesday: Schema.Struct({
            closed: Schema.optionalKey(
              Schema.Boolean.annotate({ description: 'true if the pool is closed for the day' }),
            ),
            poolTimes: Schema.Array(
              Schema.Struct({
                endTime: Schema.String.annotate({
                  description: 'pool end time for Wednesday (HH:mm)',
                }),
                startTime: Schema.String.annotate({
                  description: 'pool start time for Wednesday (HH:mm)',
                }),
              }),
            ).annotate({ description: 'pool start and end times for the day' }),
          }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putDeliveryPoolsDeliveryPoolIdRestaurants: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ deliveryPoolId: Schema.String })))
    .output(Schema.toStandardSchemaV1(DeliveryRestaurantslistSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteDeliveryPoolsDeliveryPoolIdRestaurants: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          deliveryPoolId: Schema.String,
          restaurants: Schema.optionalKey(
            Schema.Array(Schema.Number).annotate({
              description: 'A list of Just Eat restaurant ids served by the delivery pool.',
            }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
