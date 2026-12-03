import { oc } from '@orpc/contract'
import * as v from 'valibot'
import {
  AcceptanceRequestedSchema,
  AttemptedDeliveryCreatedSchema,
  AttemptedDeliveryResolvedSchema,
  AttemptedDeliveryResponseReceivedSchema,
  AutoCompleteSearchResponseSchema,
  BulkDeliveryDetailsListSchema,
  ChannelSubscriptionsWithDerivedFieldSchema,
  CheckoutGetResponseSchema,
  CheckoutUpdateResponseSchema,
  ClaimsResponseSchema,
  CommunicationChannelsSchema,
  CommunicationPreferencesSchema,
  CommunicationTypesSchema,
  ConnectorderListSchema,
  ConsumerCreateResponseSchema,
  ConsumerMarketingPreferenceSchema,
  CreateDeliveryPoolSchema,
  DeliveryRestaurantslistSchema,
  DriverLocationSchema,
  DriverStatusSchema,
  EstimatedDeliveryTimeSchema,
  ExternalSearchResponseSchema,
  FeeSchema,
  GetAvailableFulfilmentTimesResponseSchema,
  IgnoredRestaurantIdsSchema,
  ItemDecisionSchema,
  JustificationSchema,
  LateOrderCompensationQuery2Schema,
  LateOrderQuerySchema,
  LegacyTempOfflineStatusSchema,
  LocationSchema,
  MenuBaseSchema,
  MenuIngestionCompleteSchema,
  MenuIngestionResponseSchema,
  OrderAcceptedSchema,
  OrderCancelled2Schema,
  OrderClaimSchema,
  OrderEligibleForRestaurantCompensationSchema,
  OrderReadyForPreparationSchema,
  OrderRejectedSchema,
  OrderRequestV2Schema,
  OrderTimeSchema,
  OrderTimeUpdatedSchema,
  PagedAvailabilitiesResponseSchema,
  PagedCategoriesResponseSchema,
  PagedCategoryItemsResponseSchema,
  PagedDealItemVariationResponseSchema,
  PagedMenuDealGroupsResponseSchema,
  PagedMenuItemsResponseSchema,
  PagedMenuModifierGroupsResponseSchema,
  PagedVariationsResponseSchema,
  ReadyForPickupSchema,
  RestaurantDeliveryFeesSchema,
  RestaurantETAsSchema,
  RestaurantFeesSchema,
  RestaurantOfflineStatusSchema,
  RestaurantSearchResponseSchema,
  SearchResponseSchema,
  SearchWebResponseSchema,
  SendToPosFailedSchema,
  ServiceTimesDaysSchema,
  ServiceTimesSchema,
  VehicleDetailsSchema,
} from './components'

export const contract = {
  postAcceptanceRequested: oc
    .route({
      method: 'POST',
      path: '/acceptance-requested',
      tags: ['Order Acceptance Webhooks', 'publicly-accessible'],
      summary: 'Acceptance requested',
      description:
        'This webhook will be invoked whenever acceptance has been requested for the order.',
      successDescription:
        'Respond with a 200 status code to indicate that you have received the notification.',
    })
    .input(AcceptanceRequestedSchema),
  putAttemptedDeliveryQueryResolved: oc
    .route({
      method: 'PUT',
      path: '/attempted-delivery-query-resolved',
      tags: ['Attempted Delivery Webhooks', 'publicly-accessible'],
      summary: 'Attempted delivery query resolved',
      description:
        'This webhook will be invoked whenever an attempted delivery query has been resolved.',
      successDescription:
        'Respond with a 200 status code to indicate that you have received the notification.',
    })
    .input(AttemptedDeliveryResolvedSchema),
  getCheckoutTenantCheckoutId: oc
    .route({
      method: 'GET',
      path: '/checkout/{tenant}/{checkoutId}',
      tags: ['Checkout', 'publicly-accessible'],
      summary: 'Get Checkout',
      description:
        'Get the details required to fulfil an order, which includes:\n  - The restaurant selling the items to be purchased\n  - The customer making the purchase\n  - How, where and when the items will be received by the customer\n  - Instructions about the order\n',
      successDescription: 'OK : Request has succeeded.',
    })
    .input(v.object({ tenant: v.string(), checkoutId: v.string() }))
    .output(CheckoutGetResponseSchema),
  patchCheckoutTenantCheckoutId: oc
    .route({
      method: 'PATCH',
      path: '/checkout/{tenant}/{checkoutId}',
      tags: ['Checkout', 'publicly-accessible'],
      summary: 'Update Checkout',
      description:
        'Update the details required to fulfil an order, which includes:\n  - The customer making the purchase\n  - Where and when the items will be received by the customer\n  - Instructions about the order\n',
      successDescription: 'OK : Request has succeeded.',
    })
    .input(v.object({ tenant: v.string(), checkoutId: v.string() }))
    .output(CheckoutUpdateResponseSchema),
  getCheckoutTenantCheckoutIdFulfilmentAvailabletimes: oc
    .route({
      method: 'GET',
      path: '/checkout/{tenant}/{checkoutId}/fulfilment/availabletimes',
      tags: ['Checkout', 'publicly-accessible'],
      summary: 'Get Available Fulfilment Times',
      description: 'Gets a collection of times for when an order can be fulfilled.',
      successDescription: 'OK : Request has succeeded.',
    })
    .input(v.object({ tenant: v.string(), checkoutId: v.string() }))
    .output(GetAvailableFulfilmentTimesResponseSchema),
  getConsumersTenant: oc
    .route({
      method: 'GET',
      path: '/consumers/{tenant}',
      tags: ['Consumers', 'publicly-accessible'],
      summary: 'Get consumers details',
      description:
        'Currently this operation only supports retrieving a count of consumer accounts given an email address.',
      successDescription: 'Success',
    })
    .input(
      v.object({
        tenant: v.string(),
        emailAddress: v.string(),
        accountType: v.optional(v.literal('registered'), 'registered'),
        count: v.string(),
      }),
    ),
  postConsumersTenant: oc
    .route({
      method: 'POST',
      path: '/consumers/{tenant}',
      tags: ['Consumers', 'publicly-accessible'],
      summary: 'Create consumer',
      description: 'Creates a consumer for the given tenant.',
      successStatus: 201,
      successDescription: 'Consumer created.',
    })
    .input(
      v.object({
        tenant: v.string(),
        emailAddress: v.pipe(
          v.pipe(v.string(), v.email(), v.maxCodePoints(160)),
          v.description("The consumer's email address"),
        ),
        firstName: v.pipe(
          v.pipe(v.string(), v.maxCodePoints(160)),
          v.description("The consumer's first name"),
        ),
        lastName: v.pipe(
          v.pipe(v.string(), v.maxCodePoints(160)),
          v.description("The consumer's last name"),
        ),
        marketingPreferences: v.optional(ConsumerMarketingPreferenceSchema),
        password: v.optional(
          v.pipe(
            v.pipe(v.string(), v.minCodePoints(4), v.maxCodePoints(160)),
            v.description("The consumer's password"),
          ),
        ),
        registrationSource: v.optional(
          v.pipe(
            v.optional(v.picklist(['Native', 'Guest']), 'Native'),
            v.description(
              'The registration source of the consumer. Australia and New Zealand only support Guest',
            ),
          ),
        ),
      }),
    )
    .output(ConsumerCreateResponseSchema),
  getConsumersTenantMeCommunicationPreferences: oc
    .route({
      method: 'GET',
      path: '/consumers/{tenant}/me/communication-preferences',
      tags: ['Consumers', 'publicly-accessible'],
      summary: 'Get communication preferences',
      description: 'Get all communication preferences for a given consumer.',
      successDescription: 'Success',
    })
    .input(v.object({ tenant: v.string() }))
    .output(CommunicationPreferencesSchema),
  getConsumersTenantMeCommunicationPreferencesType: oc
    .route({
      method: 'GET',
      path: '/consumers/{tenant}/me/communication-preferences/{type}',
      tags: ['Consumers', 'publicly-accessible'],
      summary: "Get channel subscriptions for a given consumer's communication preference type",
      description: "Get channel subscriptions for a given consumer's communication preference type",
      successDescription: 'Success',
    })
    .input(v.object({ tenant: v.string(), type: CommunicationTypesSchema }))
    .output(ChannelSubscriptionsWithDerivedFieldSchema),
  putConsumersTenantMeCommunicationPreferencesType: oc
    .route({
      method: 'PUT',
      path: '/consumers/{tenant}/me/communication-preferences/{type}',
      tags: ['Consumers', 'publicly-accessible'],
      summary:
        "Set only the channel subscriptions for a given consumer's communication preference type",
      description:
        "Set only the channel subscriptions for a given consumer's communication preference type. E.g., An empty list of subscribed Channels implies unsubscribe from all channels.",
      successStatus: 204,
      successDescription: 'Success',
    })
    .input(
      v.object({
        tenant: v.string(),
        type: CommunicationTypesSchema,
        subscribedChannels: v.optional(
          v.pipe(
            v.array(CommunicationChannelsSchema),
            v.description('The list of channels that the consumer should only be subscribed to.'),
          ),
        ),
      }),
    ),
  postConsumersTenantMeCommunicationPreferencesTypeSubscribedChannelsChannel: oc
    .route({
      method: 'POST',
      path: '/consumers/{tenant}/me/communication-preferences/{type}/subscribedChannels/{channel}',
      tags: ['Consumers', 'publicly-accessible'],
      summary: 'Subscribe to a specific communication preference channel',
      description: 'Subscribe to a specific communication preference channel.',
      successStatus: 204,
      successDescription: 'Success',
    })
    .input(
      v.object({
        tenant: v.string(),
        type: CommunicationTypesSchema,
        channel: CommunicationChannelsSchema,
      }),
    ),
  deleteConsumersTenantMeCommunicationPreferencesTypeSubscribedChannelsChannel: oc
    .route({
      method: 'DELETE',
      path: '/consumers/{tenant}/me/communication-preferences/{type}/subscribedChannels/{channel}',
      tags: ['Consumers', 'publicly-accessible'],
      summary: 'Remove subscription of a specific communication preference channel',
      description: 'Remove subscription of a specific communication preference channel.',
      successStatus: 204,
      successDescription: 'Success',
    })
    .input(v.object({ tenant: v.string(), type: CommunicationTypesSchema, channel: v.string() })),
  putDeliveryFailed: oc
    .route({
      method: 'PUT',
      path: '/delivery-failed',
      tags: ['Attempted Delivery Webhooks', 'publicly-accessible'],
      summary: 'Delivery Attempt Failed',
      description:
        'This webhook will be invoked whenever an attempted delivery event is created from the device.',
      successDescription:
        'Respond with a 200 status code to indicate that you have received the notification.',
    })
    .input(AttemptedDeliveryCreatedSchema),
  getDeliveryFeesTenant: oc
    .route({
      method: 'GET',
      path: '/delivery-fees/{tenant}',
      tags: ['DeliveryFee', 'publicly-accessible'],
      summary: 'Get restaurant delivery fees',
      description:
        'Retrieve delivery fees for many restaurants. Returns fees and minimum order values required for delivery orders.',
      successDescription: 'Success',
    })
    .input(
      v.object({
        tenant: v.string(),
        restaurantIds: v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
          v.maxLength(200),
        ),
        deliveryTime: v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        zone: v.optional(v.string()),
        latlong: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                v.metadata({ type: 'number' }),
                v.transform((input) => Number(input)),
                v.number(),
                v.finite(),
              ),
            ),
            v.length(2),
          ),
        ),
      }),
    )
    .output(
      v.nullable(
        v.partial(
          v.object({
            restaurants: v.pipe(
              v.array(RestaurantDeliveryFeesSchema),
              v.description('Collection of restaurants for which delivery fees were found.'),
            ),
          }),
        ),
      ),
    ),
  getDeliveryEstimate: oc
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
    .output(EstimatedDeliveryTimeSchema),
  getDeliveryPools: oc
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
    ),
  postDeliveryPools: oc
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
    .input(CreateDeliveryPoolSchema),
  getDeliveryPoolsDeliveryPoolId: oc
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
    ),
  putDeliveryPoolsDeliveryPoolId: oc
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
    ),
  deleteDeliveryPoolsDeliveryPoolId: oc
    .route({
      method: 'DELETE',
      path: '/delivery/pools/{deliveryPoolId}',
      tags: ['Delivery Pools API', 'publicly-accessible'],
      summary: 'Delete a delivery pool',
      description: 'The restaurants will no longer be associated with the pool.',
      successDescription: 'Pool deleted',
    })
    .input(v.object({ deliveryPoolId: v.string() })),
  patchDeliveryPoolsDeliveryPoolId: oc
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
    ),
  getDeliveryPoolsDeliveryPoolIdAvailabilityRelative: oc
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
        v.object({
          bestGuess: v.pipe(v.string(), v.description('Your best estimation (hh:mm:ss)')),
        }),
      ),
    ),
  putDeliveryPoolsDeliveryPoolIdAvailabilityRelative: oc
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
    ),
  putDeliveryPoolsDeliveryPoolIdHours: oc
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
    ),
  putDeliveryPoolsDeliveryPoolIdRestaurants: oc
    .route({
      method: 'PUT',
      path: '/delivery/pools/{deliveryPoolId}/restaurants',
      tags: ['Delivery Pools API', 'publicly-accessible'],
      summary: 'Add restaurants to an existing delivery pool',
      description: 'Add additional restaurants to a delivery pool',
    })
    .input(v.object({ deliveryPoolId: v.string() }))
    .output(DeliveryRestaurantslistSchema),
  deleteDeliveryPoolsDeliveryPoolIdRestaurants: oc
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
    ),
  putDriverAssignedToDelivery: oc
    .route({
      method: 'PUT',
      path: '/driver-assigned-to-delivery',
      tags: ['Order Delivery Webhooks', 'publicly-accessible'],
      summary: 'Driver Assigned to Delivery',
      description: 'Driver Assigned to Delivery',
    })
    .input(DriverStatusSchema),
  putDriverAtDeliveryAddress: oc
    .route({
      method: 'PUT',
      path: '/driver-at-delivery-address',
      tags: ['Order Delivery Webhooks', 'publicly-accessible'],
      summary: 'Driver at delivery address',
      description: 'Driver at delivery address',
    })
    .input(DriverStatusSchema),
  putDriverAtRestaurant: oc
    .route({
      method: 'PUT',
      path: '/driver-at-restaurant',
      tags: ['Order Delivery Webhooks', 'publicly-accessible'],
      summary: 'Driver at restaurant',
      description: 'Driver at restaurant',
    })
    .input(DriverStatusSchema),
  putDriverHasDeliveredOrder: oc
    .route({
      method: 'PUT',
      path: '/driver-has-delivered-order',
      tags: ['Order Delivery Webhooks', 'publicly-accessible'],
      summary: 'Driver has delivered order',
      description: 'Driver has delivered order',
    })
    .input(DriverStatusSchema),
  putDriverLocation: oc
    .route({
      method: 'PUT',
      path: '/driver-location',
      tags: ['Order Delivery Webhooks', 'publicly-accessible'],
      summary: 'Driver Location',
      description: 'Driver Location',
    })
    .input(DriverLocationSchema),
  putDriverOnTheirWayToDeliveryAddress: oc
    .route({
      method: 'PUT',
      path: '/driver-on-their-way-to-delivery-address',
      tags: ['Order Delivery Webhooks', 'publicly-accessible'],
      summary: 'Driver on their way to delivery address',
      description: 'Driver on their way to delivery address',
    })
    .input(DriverStatusSchema),
  postLateOrderCompensationQuery: oc
    .route({
      method: 'POST',
      path: '/late-order-compensation-query',
      tags: ['Consumer Queries Webhooks', 'publicly-accessible'],
      summary: 'late order compensation query, restaurant response required',
      description:
        'This webhook will be invoked when a late order compensation query has been raised and a restaurant response is required.',
      successDescription:
        'Respond with a 200 status code to indicate that you have received the notification',
    })
    .input(LateOrderCompensationQuery2Schema),
  postLateOrderQuery: oc
    .route({
      method: 'POST',
      path: '/late-order-query',
      tags: ['Consumer Queries Webhooks', 'publicly-accessible'],
      summary: 'late order query, restaurant response required',
      description:
        'This webhook will be invoked when a late order query has been raised and a restaurant response is required.',
      successDescription:
        'Respond with a 200 status code to indicate that you have received the notification.',
    })
    .input(LateOrderQuerySchema),
  postMenuIngestionComplete: oc
    .route({
      method: 'POST',
      path: '/menu-ingestion-complete',
      tags: ['Restaurant Webhooks', 'publicly-accessible'],
      summary: 'Menu ingestion complete',
      description:
        'Callback to confirm that an attempt to ingest a menu has completed either successfully or unsuccessfully',
    })
    .input(MenuIngestionCompleteSchema),
  postOrderAccepted: oc
    .route({
      method: 'POST',
      path: '/order-accepted',
      tags: ['Order Acceptance Webhooks', 'publicly-accessible'],
      summary: 'Order accepted',
      description: 'This webhook will be invoked whenever the order was accepted.',
      successDescription:
        'Respond with a 200 status code to indicate that you have received the notification.',
    })
    .input(OrderAcceptedSchema),
  postOrderCancelled: oc
    .route({
      method: 'POST',
      path: '/order-cancelled',
      tags: ['Order Acceptance Webhooks', 'publicly-accessible'],
      summary: 'Order cancelled',
      description: 'This webhook will be invoked whenever the order was cancelled.',
      successDescription:
        'Respond with a 200 status code to indicate that you have received the notification.',
    })
    .input(OrderCancelled2Schema),
  postOrderEligibleForRestaurantCompensation: oc
    .route({
      method: 'POST',
      path: '/order-eligible-for-restaurant-compensation',
      tags: ['RestaurantQueries Webhooks', 'publicly-accessible'],
      summary: 'Order Eligible For Restaurant Compensation',
      description:
        'This webhook will be invoked for every cancelled order and it will inform if the order is eligible for compensation.\n',
      successDescription:
        'Respond with a 200 status code to indicate that you have received the notification.',
    })
    .input(OrderEligibleForRestaurantCompensationSchema),
  putOrderIsReadyForPickup: oc
    .route({
      method: 'PUT',
      path: '/order-is-ready-for-pickup',
      tags: ['Order Delivery Webhooks', 'publicly-accessible'],
      summary: 'Order ready for pickup',
      description:
        '<p>The "Ready for pickup" event lets the delivery partner know that the food has been cooked and is now ready for collection up from the restaurant.</p><p>When this event is received, it is important that you let your driver know that the order should now be collected from inside the restaurant. For example, this driver notification could take the form of an in-app notification or an SMS message.</p><p>This communication is needed to support restaurants who are unable to accommodate drivers inside their premises, as it allows restaurants to notify drivers waiting outside that they should come inside to collect their order.</p><p>NB&semi; This event can be sent by the restaurant at any point after the order is accepted by the restaurant (for instance, this event may be sent before the driver has arrived at the restaurant).</p>',
      successDescription:
        'Upon successful receipt of the event, delivery partners should return a 200 HTTP status code indicating acknowledgement of transmission.',
    })
    .input(ReadyForPickupSchema),
  postOrderReadyForPreparationAsync: oc
    .route({
      method: 'POST',
      path: '/order-ready-for-preparation-async',
      tags: ['Order Webhooks', 'publicly-accessible'],
      summary: 'Order ready for preparation (async)',
      description:
        'This webhook will be invoked when we have determined that an order is ready for preparation. Upon receiving the request, you should perform any preparation-related activities, such as sending the order to the POS system / kitchen screen.\n**NOTE:** This version of the webhook is asynchronous, and we expect a response in two parts:\n  1. We expect an immediate `202` response from this webhook to denote that you have received the request;\n  2. Following that, we expect an [async callback](#section/Async-Webhooks) - indicating either success or failure of the operation. The body for the async callbacks are as below:\n  \n  **Success callback**\n  ```\n  {\n        "status": "Success",\n        "message": "Order successfully sent to POS",\n        "data": {}\n  }\n  ```\n  **Failure callback**\n  ```\n  {\n        "status": "Failure",\n        "message": "{errorMessage}",   // e.g. "The POS is currently in use"\n        "data": {}\n  }\n  ```\n',
      successStatus: 202,
      successDescription:
        'Upon successful receipt of this event, a `202` status code should be returned, indicating the request has been accepted. You should then later respond with the result of processing this request, via the [callback URL](#section/Async-Webhooks) endpoint.',
    })
    .input(OrderReadyForPreparationSchema),
  postOrderReadyForPreparationSync: oc
    .route({
      method: 'POST',
      path: '/order-ready-for-preparation-sync',
      tags: ['Order Webhooks', 'publicly-accessible'],
      summary: 'Order ready for preparation (sync)',
      description:
        'This webhook will be invoked when we have determined that an order is ready for preparation. Upon receiving the request, you should perform any preparation-related activities, such as sending the order to the POS system / kitchen screen.\n',
      successDescription:
        'Respond with a 200 status code to indicate that you have received the notification.',
    })
    .input(OrderReadyForPreparationSchema),
  postOrderRejected: oc
    .route({
      method: 'POST',
      path: '/order-rejected',
      tags: ['Order Acceptance Webhooks', 'publicly-accessible'],
      summary: 'Order rejected',
      description: 'This webhook will be invoked whenever the order was rejected.',
      successDescription:
        'Respond with a 200 status code to indicate that you have received the notification.',
    })
    .input(OrderRejectedSchema),
  putOrderRequiresDeliveryAcceptance: oc
    .route({
      method: 'PUT',
      path: '/order-requires-delivery-acceptance',
      tags: ['Order Delivery Webhooks', 'publicly-accessible'],
      summary: 'Order requires delivery acceptance',
      description:
        'This webhook will be invoked when we have determined that an order is required acceptance for delivery. Upon receiving the request, the order should be scheduled for pickup by a courier/driver. We expect an immediate `201` response from this webhook to denote that you have received the request.',
      successStatus: 201,
      successDescription:
        'In the event of successful handling of the request, a 201 status code should be returned, indicating acknowledgement of transmission success.',
    })
    .input(ConnectorderListSchema),
  postOrderTimeUpdated: oc
    .route({
      method: 'POST',
      path: '/order-time-updated',
      tags: ['Restaurant Webhooks', 'publicly-accessible'],
      summary: 'Order time updated',
      description:
        'Callback to notify recipients that there has been a change to the restaurant order times for a given day and service type',
    })
    .input(OrderTimeUpdatedSchema),
  postOrders: oc
    .route({
      method: 'POST',
      path: '/orders',
      tags: ['Order API', 'publicly-accessible'],
      summary: 'Create order',
      description: 'Create order',
      successStatus: 201,
    })
    .input(OrderRequestV2Schema)
    .output(v.partial(v.object({ OrderId: v.string() }))),
  putOrdersDeliverystateDriverlocation: oc
    .route({
      method: 'PUT',
      path: '/orders/deliverystate/driverlocation',
      tags: ['Order Delivery API', 'publicly-accessible'],
      summary: 'Update current driver locations (bulk upload)',
      description: 'Current driver location (bulk upload)',
    })
    .input(BulkDeliveryDetailsListSchema),
  putOrdersOrderIdAccept: oc
    .route({
      method: 'PUT',
      path: '/orders/{orderId}/accept',
      tags: ['Order Acceptance API', 'publicly-accessible'],
      summary: 'Accept order',
      description:
        "Call when an order has been accepted. An order can only be accepted if it hasn't previously been accepted, rejected, cancelled or ignored",
    })
    .input(
      v.object({
        orderId: v.string(),
        TimeAcceptedFor: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
      }),
    ),
  putOrdersOrderIdCancel: oc
    .route({
      method: 'PUT',
      path: '/orders/{orderId}/cancel',
      tags: ['Order Acceptance API', 'publicly-accessible'],
      summary: 'Cancel order',
      description:
        'Call when an order has been cancelled by Ops. Cancelling an order overrides any previous accept/reject calls. This should not be used for restaurant rejection but only from Ops involvement',
    })
    .input(
      v.object({
        orderId: v.string(),
        Message: v.optional(
          v.pipe(v.string(), v.description('Reason why this order is being cancelled.')),
        ),
      }),
    ),
  postOrdersOrderIdComplete: oc
    .route({
      method: 'POST',
      path: '/orders/{orderId}/complete',
      tags: ['Order Acceptance API', 'publicly-accessible'],
      summary: 'Complete order',
      description:
        "Call when an order is complete. An order can only be marked as complete if it hasn't already been marked as cancelled or complete.",
      successStatus: 204,
      successDescription: 'No content - status updated successfully',
    })
    .input(v.object({ orderId: v.string() })),
  putOrdersOrderIdDeliverystateAtdeliveryaddress: oc
    .route({
      method: 'PUT',
      path: '/orders/{orderId}/deliverystate/atdeliveryaddress',
      tags: ['Order Delivery API', 'publicly-accessible'],
      summary: 'Update order with driver at delivery address details',
      description:
        "<p>The _at delivery address_ callback should be sent when the driver thinks that they have arrived at the specified delivery address.</p><p>NB&semi; This callback should be distinct from the delivered callback, as Just Eat use this callback to understand how much time is spent locating the customer's address.</p>",
    })
    .input(
      v.object({
        orderId: v.string(),
        Location: v.optional(LocationSchema),
        TimeStampWithUtcOffset: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.description('This should represent the delivery detailed updated timestamp.'),
          ),
        ),
      }),
    ),
  putOrdersOrderIdDeliverystateAtrestaurant: oc
    .route({
      method: 'PUT',
      path: '/orders/{orderId}/deliverystate/atrestaurant',
      tags: ['Order Delivery API', 'publicly-accessible'],
      summary: 'Update order with driver at restaurant details',
      description:
        'The _at restaurant_ callback should be sent when the driver arrives at the restaurant and is ready to collect the order.',
    })
    .input(
      v.object({
        orderId: v.string(),
        EtaAtDeliveryAddress: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.description(
              "This should represent the delivery partner's best guess at when the driver will arrive at the delivery address.",
            ),
          ),
        ),
        Location: v.optional(LocationSchema),
        TimeStampWithUtcOffset: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.description('This should represent the Eta calculated timestamp.'),
          ),
        ),
      }),
    ),
  putOrdersOrderIdDeliverystateAtrestauranteta: oc
    .route({
      method: 'PUT',
      path: '/orders/{orderId}/deliverystate/atrestauranteta',
      tags: ['Order Delivery API', 'publicly-accessible'],
      summary: "Update the driver's estimated time to arrive at the Restaurant",
      description:
        '<p>In the UK, this endpoint updates the estimated arrival time at the restaurant. This value can be overridden from other endpoints like <a href="https://uk.api.just-eat.io/docs#tag/Order-Delivery-API/paths/~1orders~1{orderId}~1deliverystate~1driverlocation/put">Driver Locations</a> </p> <p> This endpoint should be used to set initial at restaurant ETAs prior to driver assignment where available. The earlier a delivery partner is able to provide an estimate of when the driver will arrive at the restaurant the more likely it is that driver arrival and order preparation will be aligned. </p> <p> In other tenants (Not UK):Note that if set for a given order, this Eta will NOT be overridden by any other at restaurant ETAs provided in `DriverAssigned` or `DriverLocation` requests</p> <p>This value is significant since it informs when a restaurant is instructed to start preparing food. When the time remaining between current time and the estimated time of arrival becomes less than the restaurant\'s configured preparation time, food preparation is initiated</p>',
    })
    .input(
      v.object({
        orderId: v.string(),
        bestGuess: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.description(
              "This should represent the delivery partner's best guess at when the driver will arrive at the restaurant.",
            ),
          ),
        ),
        estimatedAt: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.description('This is the time at which you are doing the estimation'),
          ),
        ),
      }),
    ),
  putOrdersOrderIdDeliverystateDelivered: oc
    .route({
      method: 'PUT',
      path: '/orders/{orderId}/deliverystate/delivered',
      tags: ['Order Delivery API', 'publicly-accessible'],
      summary: 'Update order with delivered details',
      description:
        'The _delivered_ callback should be sent when the driver has handed the food to the customer and completed the order.',
    })
    .input(
      v.object({
        orderId: v.string(),
        Location: v.optional(LocationSchema),
        TimeStampWithUtcOffset: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.description('This should represent the delivery detailed updated timestamp.'),
          ),
        ),
      }),
    ),
  putOrdersOrderIdDeliverystateDriverassigned: oc
    .route({
      method: 'PUT',
      path: '/orders/{orderId}/deliverystate/driverassigned',
      tags: ['Order Delivery API', 'publicly-accessible'],
      summary: 'Update order with driver assigned details',
      description:
        'The _driver assigned_ callback should be sent when a driver is assigned to the order. It should communicate important details about the driver - and also an estimated time for the driver to arrive at the restaurant and delivery address.',
    })
    .input(
      v.object({
        orderId: v.string(),
        DriverContactNumber: v.optional(
          v.pipe(
            v.string(),
            v.description("This should represent the driver's contact number."),
            v.metadata({ examples: ['07123456789'] }),
          ),
        ),
        DriverName: v.optional(
          v.pipe(
            v.string(),
            v.description("This should represent the driver's name."),
            v.metadata({ examples: ['David'] }),
          ),
        ),
        EtaAtDeliveryAddress: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.description(
              "This should represent the delivery partner's best guess at when the driver will arrive at the delivery address.",
            ),
            v.metadata({ examples: ['2020-12-25T16:45:28.7537228+00:00'] }),
          ),
        ),
        EtaAtRestaurant: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.description(
              "This should represent the delivery partner's best guess at when the driver will arrive at the restaurant. In other words, it should not just contain the pick-up time initially requested by Just Eat.",
            ),
            v.metadata({ examples: ['2020-12-25T15:30:28.7537228+00:00'] }),
          ),
        ),
        Location: v.optional(LocationSchema),
        TimeStampWithUtcOffset: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.description('This should represent the driver assigned timestamp.'),
            v.metadata({ examples: ['2020-12-25T15:45:28.7537228+00:00'] }),
          ),
        ),
        VehicleDetails: v.optional(VehicleDetailsSchema),
      }),
    ),
  putOrdersOrderIdDeliverystateDriverlocation: oc
    .route({
      method: 'PUT',
      path: '/orders/{orderId}/deliverystate/driverlocation',
      tags: ['Order Delivery API', 'publicly-accessible'],
      summary: "Update the driver's current location",
      description:
        "<p>Just Eat requires all delivery partners to send regular driver location callbacks, that record the GPS location of the drivers assigned to each order</p><p>Partners should aim to supply this callback approximately every 10 seconds.</p><p>Please provide an up-to-date ETA for when the driver will reach the restaurant in this request - this value is significant since it informs when a restaurant is instructed to start preparing food - when the time remaining between current time and the estimated time of arrival becomes less than the restaurant's configured preparation time, food preparation is initiated</p><p>Note that at restaurant Eta provided in this request will NOT override any ETA set in the Driver At Restaurant Eta request</p>",
    })
    .input(
      v.object({
        orderId: v.string(),
        EtaAtDeliveryAddress: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.description(
              "This should represent the delivery partner's best guess at when the driver will arrive at the delivery address.",
            ),
            v.metadata({ examples: ['2020-12-25T16:45:28.7537228+00:00'] }),
          ),
        ),
        EtaAtRestaurant: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.description(
              "This should represent the delivery partner's best guess at when the driver will arrive at the restaurant.",
            ),
            v.metadata({ examples: ['2020-12-25T16:30:28.7537228+00:00'] }),
          ),
        ),
        Location: v.optional(LocationSchema),
        TimeStampWithUtcOffset: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.description('This should represent the location updated timestamp.'),
            v.metadata({ examples: ['2020-12-25T15:45:28.7537228+00:00'] }),
          ),
        ),
      }),
    ),
  putOrdersOrderIdDeliverystateDriverunassigned: oc
    .route({
      method: 'PUT',
      path: '/orders/{orderId}/deliverystate/driverunassigned',
      tags: ['Order Delivery API', 'publicly-accessible'],
      summary: 'Update order with driver unassigned details',
      description:
        'The _driver unassigned_ callback should be sent when a driver is unassigned from the order. It may details about the reason for cancelling the assignment, the driver details, and any newer at restaurant and customer estimations.',
    })
    .input(
      v.object({
        orderId: v.string(),
        Comment: v.optional(
          v.pipe(
            v.string(),
            v.description('This should represent the comment on the unassignment.'),
            v.metadata({ examples: ['Order was not ready'] }),
          ),
        ),
        DriverContactNumber: v.optional(
          v.pipe(
            v.string(),
            v.description("This should represent the driver's contact number."),
            v.metadata({ examples: ['07123456789'] }),
          ),
        ),
        DriverName: v.optional(
          v.pipe(
            v.string(),
            v.description("This should represent the driver's name."),
            v.metadata({ examples: ['David McDriverson'] }),
          ),
        ),
        EtaAtDeliveryAddress: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.description(
              "This should represent the delivery partner's best guess at when the driver will arrive at the delivery address.",
            ),
            v.metadata({ examples: ['2020-12-25T16:45:28.7537228+00:00'] }),
          ),
        ),
        EtaAtRestaurant: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.description(
              "This should represent the delivery partner's best guess at when the driver will arrive at the restaurant. In other words, it should not just contain the pick-up time initially requested by Just Eat.",
            ),
            v.metadata({ examples: ['2020-12-25T16:30:28.7537228+00:00'] }),
          ),
        ),
        'Location:': v.optional(LocationSchema),
        Reason: v.optional(
          v.pipe(
            v.string(),
            v.description(
              "This should represent the delivery partner's reason for unassigning themselves from the order.",
            ),
            v.metadata({ examples: ['package_not_ready'] }),
          ),
        ),
        TimeStampWithUtcOffset: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.description('This should represent the driver unassigned timestamp.'),
            v.metadata({ examples: ['2020-12-25T15:30:28.7537228+00:00'] }),
          ),
        ),
        UnassignedBy: v.optional(
          v.pipe(
            v.string(),
            v.description('This should represent the actor who triggered unassignment.'),
            v.metadata({ examples: ['operation'] }),
          ),
        ),
      }),
    ),
  putOrdersOrderIdDeliverystateOnitsway: oc
    .route({
      method: 'PUT',
      path: '/orders/{orderId}/deliverystate/onitsway',
      tags: ['Order Delivery API', 'publicly-accessible'],
      summary: 'Update order with driver on its way details',
      description:
        "The _on its way_ callback should be sent when the driver departs the restaurant with the customer's order. It should contain an ETA that records when the driver expects to arrive at the customer's address.",
    })
    .input(
      v.object({
        orderId: v.string(),
        EstimatedArrivalTime: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.description(
              "This should represent the delivery partner's best guess at when the driver will arrive at the customer's address. In other words, it should not just contain the delivery time initially requested by Just Eat.",
            ),
            v.metadata({ examples: ['2020-12-25T16:45:28.7537228+00:00'] }),
          ),
        ),
        Location: v.optional(LocationSchema),
        TimeStampWithUtcOffset: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.description('This should represent the driver on its ways timestamp.'),
            v.metadata({ examples: ['2020-12-25T15:30:28.7537228+00:00'] }),
          ),
        ),
      }),
    ),
  putOrdersOrderIdDuedate: oc
    .route({
      method: 'PUT',
      path: '/orders/{orderId}/duedate',
      tags: ['Order Acceptance API', 'publicly-accessible'],
      summary: 'Update order ETA',
      description:
        'Use this to update the estimated time of arrival for an order (i.e. when you expect the customer to receive the food). NOTE: An initial estimate is given [upon acceptance](#/paths/~1orders~1{orderId}~1accept/put). This endpoint can be used to update that estimate.\n',
    })
    .input(
      v.object({
        orderId: v.string(),
        DueDate: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.description('The updated ETA for the order'),
          ),
        ),
      }),
    ),
  putOrdersOrderIdIgnore: oc
    .route({
      method: 'PUT',
      path: '/orders/{orderId}/ignore',
      tags: ['Order Acceptance API', 'publicly-accessible'],
      summary: 'Ignore order',
      description:
        "Call when an order has been ignored by restaurant. An order can only be ignored if it hasn't previously been accepted, rejected, cancelled or ignored",
    })
    .input(v.object({ orderId: v.string() })),
  postOrdersOrderIdReadyforcollection: oc
    .route({
      method: 'POST',
      path: '/orders/{orderId}/readyforcollection',
      tags: ['Order Acceptance API', 'publicly-accessible'],
      summary: 'Mark order as ready for collection',
      description:
        'Call when a collection order is ready to be collected by the customer. An order can only be marked as ready for collection if it is a collection order in the accepted state.',
      successStatus: 204,
      successDescription: 'No content - status updated successfully',
    })
    .input(v.object({ orderId: v.string() })),
  putOrdersOrderIdReject: oc
    .route({
      method: 'PUT',
      path: '/orders/{orderId}/reject',
      tags: ['Order Acceptance API', 'publicly-accessible'],
      summary: 'Reject order',
      description:
        "Call when an order has been rejected. An order can only be rejected if it hasn't previously been accepted, rejected, cancelled or ignored",
    })
    .input(
      v.object({
        orderId: v.string(),
        Message: v.optional(
          v.pipe(v.string(), v.description('Reason why this order is being rejected.')),
        ),
      }),
    ),
  postOrdersTenantOrderIdConsumerqueriesLateorderRestaurantresponse: oc
    .route({
      method: 'POST',
      path: '/orders/{tenant}/{orderId}/consumerqueries/lateorder/restaurantresponse',
      tags: ['ConsumerQueries', 'publicly-accessible'],
      summary: 'Response to Late Order Update Request',
      description:
        'If a customer has requested an update on the status of a late order, a response can be given by calling this endpoint.',
      successStatus: 202,
      successDescription: 'Accepted',
    })
    .input(
      v.object({
        tenant: v.string(),
        orderId: v.string(),
        additionalDeliveryTimeToAddMinutes: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('The amount of time to add to the current delivery estimate in minutes'),
          ),
        ),
        lateOrderStatus: v.optional(
          v.pipe(
            v.picklist(['Preparing', 'OnItsWay', 'Delivered']),
            v.description('The updated later order query status'),
          ),
        ),
      }),
    ),
  postOrdersTenantOrderIdConsumerqueriesLateordercompensationRestaurantresponse: oc
    .route({
      method: 'POST',
      path: '/orders/{tenant}/{orderId}/consumerqueries/lateordercompensation/restaurantresponse',
      tags: ['ConsumerQueries', 'publicly-accessible'],
      summary: 'Update late order compensation request with Restaurant response',
      description:
        'If a customer has requested compensation for a late order, a restaurant response is given by calling this endpoint.',
      successStatus: 202,
      successDescription: 'Accepted',
    })
    .input(
      v.object({
        tenant: v.string(),
        orderId: v.string(),
        acceptedAmount: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description(
              'The monetary amount of compensation granted, in cents/pence. Required when `isAccepted = true`.',
            ),
          ),
        ),
        isAccepted: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Flag to indicate whether a compensation request has been accepted or rejected.',
            ),
          ),
        ),
        rejectedReasonCode: v.optional(
          v.pipe(
            v.picklist([
              'BadTraffic',
              'BadWeather',
              'BusierThanExpected',
              'CompensatedWithItem',
              'NoReason',
            ]),
            v.description(
              "\n- `BadTraffic` : The driver was stuck in heavy traffic, sorry.\n- `BadWeather` : The bad weather was delaying our deliveries, sorry.\n- `BusierThanExpected` : Our restaurant was busier than we expected.\n- `CompensatedWithItem` : We gave you something from the menu free of charge to make up for it.\n- `NoReason` : We're really sorry your order was late. We hope you enjoyed your food.",
            ),
          ),
        ),
      }),
    ),
  postOrdersTenantOrderIdRestaurantqueriesCompensation: oc
    .route({
      method: 'POST',
      path: '/orders/{tenant}/{orderId}/restaurantqueries/compensation',
      tags: ['RestaurantQueries', 'publicly-accessible'],
      summary: 'Create Compensation requests',
      description:
        'When an order is cancelled the restaurant might be eligible for compensation, this endpoint allows a request for compensation to be created.',
      successStatus: 201,
    })
    .input(
      v.object({
        tenant: v.string(),
        orderId: v.string(),
        Comments: v.optional(
          v.pipe(v.string(), v.description('Any other comments to add to the request')),
        ),
        ReasonCode: v.optional(
          v.pipe(
            v.picklist(['NotSet', 'BeingPrepared', 'OnItsWay', 'Delivered', 'Unknown']),
            v.description('The reason why compensation is due'),
          ),
        ),
      }),
    ),
  putRedeliveryRequested: oc
    .route({
      method: 'PUT',
      path: '/redelivery-requested',
      tags: ['Order Acceptance Webhooks', 'publicly-accessible'],
      summary: 'Customer Requested Redelivery',
      description:
        'This webhook will be invoked whenever the customer responds to the attempted delivery notification.',
      successDescription:
        'Respond with a 200 status code to indicate that you have received the notification.',
    })
    .input(AttemptedDeliveryResponseReceivedSchema),
  putRestaurantOfflineStatus: oc
    .route({
      method: 'PUT',
      path: '/restaurant-offline-status',
      tags: ['Restaurant Events Webhooks', 'publicly-accessible'],
      summary: 'Restaurant Offline Status',
      description:
        "Callback to notify that a restaurant has been taken offline through an active Restaurant Event or there's been a change in whether the restaurant can override a previous offline status.",
    })
    .input(RestaurantOfflineStatusSchema),
  putRestaurantOnlineStatus: oc
    .route({
      method: 'PUT',
      path: '/restaurant-online-status',
      tags: ['Restaurant Events Webhooks', 'publicly-accessible'],
      summary: 'Restaurant Online Status',
      description:
        'Callback to notify that a restaurant is now able to come back online as there are no longer any active offline Restaurant Events',
    })
    .input(RestaurantOfflineStatusSchema),
  getRestaurantsBylatlong: oc
    .route({
      method: 'GET',
      path: '/restaurants/bylatlong',
      tags: ['Restaurants', 'publicly-accessible'],
      summary: 'Get restaurants by location',
      description: 'Provides details of all restaurants that deliver to the specified location',
    })
    .input(
      v.object({
        latitude: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
        longitude: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
        cuisine: v.optional(v.string()),
        restaurantName: v.optional(v.string()),
        brandName: v.optional(v.string()),
      }),
    )
    .output(v.union([SearchResponseSchema, ExternalSearchResponseSchema, SearchWebResponseSchema])),
  getRestaurantsBypostcodePostcode: oc
    .route({
      method: 'GET',
      path: '/restaurants/bypostcode/{postcode}',
      tags: ['Restaurants', 'publicly-accessible'],
      summary: 'Get restaurants by postcode',
      description: 'Provides details of restaurants that deliver to the specified postcode',
    })
    .input(
      v.object({
        postcode: v.string(),
        cuisine: v.optional(v.string()),
        restaurantName: v.optional(v.string()),
        brandName: v.optional(v.string()),
      }),
    )
    .output(v.union([SearchResponseSchema, ExternalSearchResponseSchema, SearchWebResponseSchema])),
  putRestaurantsDriverEta: oc
    .route({
      method: 'PUT',
      path: '/restaurants/driver/eta',
      tags: ['Restaurants', 'publicly-accessible'],
      summary: 'Set ETA for pickup',
      description:
        'Set the average amount of time it will take a driver to collect a new order from a restaurant.',
      successStatus: 202,
      successDescription: 'Update will take effect shortly',
    })
    .input(RestaurantETAsSchema)
    .output(IgnoredRestaurantIdsSchema),
  getRestaurantsTenantRestaurantIdCatalogue: oc
    .route({
      method: 'GET',
      path: '/restaurants/{tenant}/{restaurantId}/catalogue',
      tags: ['Restaurants', 'publicly-accessible'],
      summary: 'Get product catalogue',
      description: "Get details of the restaurant's product catalogue",
      successDescription: 'Request succeeded.',
    })
    .input(v.object({ tenant: v.string(), restaurantId: v.string() }))
    .output(MenuBaseSchema),
  getRestaurantsTenantRestaurantIdCatalogueAvailabilities: oc
    .route({
      method: 'GET',
      path: '/restaurants/{tenant}/{restaurantId}/catalogue/availabilities',
      tags: ['Restaurants', 'publicly-accessible'],
      summary: 'Get all availabilities',
      description: "Get all availabilities on the restaurant's menu",
      successDescription: 'Request succeeded.',
    })
    .input(
      v.object({
        tenant: v.string(),
        restaurantId: v.string(),
        limit: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        after: v.optional(v.string()),
      }),
    )
    .output(PagedAvailabilitiesResponseSchema),
  getRestaurantsTenantRestaurantIdCatalogueCategories: oc
    .route({
      method: 'GET',
      path: '/restaurants/{tenant}/{restaurantId}/catalogue/categories',
      tags: ['Restaurants', 'publicly-accessible'],
      summary: 'Get all categories',
      description: "Get all categories on the restaurant's menu",
      successDescription: 'Request succeeded.',
    })
    .input(
      v.object({
        tenant: v.string(),
        restaurantId: v.string(),
        limit: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        after: v.optional(v.string()),
      }),
    )
    .output(PagedCategoriesResponseSchema),
  getRestaurantsTenantRestaurantIdCatalogueCategoriesCategoryIdItems: oc
    .route({
      method: 'GET',
      path: '/restaurants/{tenant}/{restaurantId}/catalogue/categories/{categoryId}/items',
      tags: ['Restaurants', 'publicly-accessible'],
      summary: 'Get all category item IDs',
      description: 'Get all item IDs which are assigned to the specified category',
      successDescription: 'Request succeeded.',
    })
    .input(
      v.object({
        tenant: v.string(),
        restaurantId: v.string(),
        categoryId: v.string(),
        limit: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        after: v.optional(v.string()),
      }),
    )
    .output(PagedCategoryItemsResponseSchema),
  getRestaurantsTenantRestaurantIdCatalogueItems: oc
    .route({
      method: 'GET',
      path: '/restaurants/{tenant}/{restaurantId}/catalogue/items',
      tags: ['Restaurants', 'publicly-accessible'],
      summary: 'Get all menu items',
      description: "Get all menu items on the restaurant's menu",
      successDescription: 'Request succeeded.',
    })
    .input(
      v.object({
        tenant: v.string(),
        restaurantId: v.string(),
        limit: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        after: v.optional(v.string()),
      }),
    )
    .output(PagedMenuItemsResponseSchema),
  getRestaurantsTenantRestaurantIdCatalogueItemsItemIdDealgroups: oc
    .route({
      method: 'GET',
      path: '/restaurants/{tenant}/{restaurantId}/catalogue/items/{itemId}/dealgroups',
      tags: ['Restaurants', 'publicly-accessible'],
      summary: 'Get all menu item deal groups',
      description: 'Get all deal groups for the menu item with the provided ID',
      successDescription: 'Request succeeded.',
    })
    .input(
      v.object({
        tenant: v.string(),
        restaurantId: v.string(),
        itemId: v.string(),
        limit: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        after: v.optional(v.string()),
      }),
    )
    .output(PagedMenuDealGroupsResponseSchema),
  getRestaurantsTenantRestaurantIdCatalogueItemsItemIdDealgroupsDealGroupIdDealitemvariations: oc
    .route({
      method: 'GET',
      path: '/restaurants/{tenant}/{restaurantId}/catalogue/items/{itemId}/dealgroups/{dealGroupId}/dealitemvariations',
      tags: ['Restaurants', 'publicly-accessible'],
      summary: 'Get all deal item variations for a deal group',
      description:
        'Get all deal item variations for the deal group with the specified ID, in the menu item with the specified ID',
      successDescription: 'Request succeeded.',
    })
    .input(
      v.object({
        tenant: v.string(),
        restaurantId: v.string(),
        itemId: v.string(),
        dealGroupId: v.string(),
        limit: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        after: v.optional(v.string()),
      }),
    )
    .output(PagedDealItemVariationResponseSchema),
  getRestaurantsTenantRestaurantIdCatalogueItemsItemIdModifiergroups: oc
    .route({
      method: 'GET',
      path: '/restaurants/{tenant}/{restaurantId}/catalogue/items/{itemId}/modifiergroups',
      tags: ['Restaurants', 'publicly-accessible'],
      summary: 'Get all menu item modifier groups',
      description: 'Get all modifier groups for the menu item with the provided ID',
      successDescription: 'Request succeeded.',
    })
    .input(
      v.object({
        tenant: v.string(),
        restaurantId: v.string(),
        itemId: v.string(),
        limit: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        after: v.optional(v.string()),
      }),
    )
    .output(PagedMenuModifierGroupsResponseSchema),
  getRestaurantsTenantRestaurantIdCatalogueItemsItemIdVariations: oc
    .route({
      method: 'GET',
      path: '/restaurants/{tenant}/{restaurantId}/catalogue/items/{itemId}/variations',
      tags: ['Restaurants', 'publicly-accessible'],
      summary: 'Get all menu item variations',
      description: 'Get all variations for the menu item with the provided ID',
      successDescription: 'Request succeeded.',
    })
    .input(
      v.object({
        tenant: v.string(),
        restaurantId: v.string(),
        itemId: v.string(),
        limit: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        after: v.optional(v.string()),
      }),
    )
    .output(PagedVariationsResponseSchema),
  getRestaurantsTenantRestaurantIdCustomerclaims: oc
    .route({
      method: 'GET',
      path: '/restaurants/{tenant}/{restaurantId}/customerclaims',
      tags: ['Restaurant Claims', 'publicly-accessible'],
      summary: 'Get claims',
      description: 'Provides claims for a given restaurant with optional filtering',
      successDescription: 'Request succeeded',
    })
    .input(
      v.object({
        tenant: v.string(),
        restaurantId: v.string(),
        fromDate: v.optional(
          v.nullable(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
        ),
        toDate: v.optional(
          v.nullable(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
        ),
        limit: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.unknown(),
                v.transform((input) => (input === 'null' ? null : input)),
                v.nullable(
                  v.pipe(
                    v.string(),
                    v.regex(/^-?(?:0|[1-9]\d*)$/),
                    v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
                    v.transform((input) => Number(input)),
                    v.number(),
                    v.safeInteger(),
                    v.minValue(-2147483648),
                    v.maxValue(2147483647),
                    v.minValue(1),
                    v.maxValue(100),
                  ),
                ),
              ),
              '20',
            ),
            v.metadata({ default: 20 }),
          ),
        ),
        offset: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === 'null' ? null : input)),
            v.nullable(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: 0, maximum: 2147483647 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(-2147483648),
                v.maxValue(2147483647),
                v.minValue(0),
              ),
            ),
          ),
        ),
      }),
    )
    .output(ClaimsResponseSchema),
  getRestaurantsTenantRestaurantIdCustomerclaimsId: oc
    .route({
      method: 'GET',
      path: '/restaurants/{tenant}/{restaurantId}/customerclaims/{id}',
      tags: ['Restaurant Claims', 'publicly-accessible'],
      summary: 'Get order claim',
      description: 'Get information about a order claim',
      successDescription: 'Request succeeded',
    })
    .input(v.object({ tenant: v.string(), restaurantId: v.string(), id: v.string() }))
    .output(OrderClaimSchema),
  postRestaurantsTenantRestaurantIdCustomerclaimsIdRestaurantresponse: oc
    .route({
      method: 'POST',
      path: '/restaurants/{tenant}/{restaurantId}/customerclaims/{id}/restaurantresponse',
      tags: ['Restaurant Claims', 'publicly-accessible'],
      summary: 'Submit a restaurant response for the claim',
      description:
        'Submit a restaurant response for the claim, where the restaurant can tell us if they accept or reject the claim',
      successStatus: 201,
      successDescription: 'Request succeeded. Your response to the claim has been submitted',
    })
    .input(
      v.object({
        tenant: v.string(),
        restaurantId: v.string(),
        id: v.string(),
        decision: v.optional(
          v.pipe(
            v.picklist(['Accepted', 'Rejected', 'PartiallyAccepted']),
            v.description('Decision on the claim'),
          ),
        ),
        items: v.optional(
          v.pipe(
            v.nullable(v.array(ItemDecisionSchema)),
            v.description('Decisions on the items of a claim'),
          ),
        ),
        justification: v.optional(JustificationSchema),
      }),
    ),
  putRestaurantsTenantRestaurantIdCustomerclaimsIdRestaurantresponseJustification: oc
    .route({
      method: 'PUT',
      path: '/restaurants/{tenant}/{restaurantId}/customerclaims/{id}/restaurantresponse/justification',
      tags: ['Restaurant Claims', 'publicly-accessible'],
      summary: 'Add reason and comments to the response',
      description: 'Add reason and optional comments in case of rejection of order claim',
      successStatus: 204,
      successDescription: 'Request succeeded. Justification was successfully submitted',
    })
    .input(
      v.object({
        tenant: v.string(),
        restaurantId: v.string(),
        id: v.string(),
        comments: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description(
              'Comment from the restaurant owner in case they rejected at least one of the items and want to type their own rejection reason',
            ),
          ),
        ),
        reason: v.optional(
          v.pipe(
            v.picklist([
              'AlreadyRefunded',
              'ItemReplaced',
              'PartialRefundRequired',
              'WasNotMissing',
              'WillRedeliver',
              'OrderWasHot',
              'OrderWasOnTime',
              'OrderWasPacked',
              'FoodWasIntact',
              'AddExtraItem',
              'Other',
            ]),
            v.description('One of the predefined reasons'),
          ),
        ),
      }),
    ),
  getRestaurantsTenantRestaurantIdFees: oc
    .route({
      method: 'GET',
      path: '/restaurants/{tenant}/{restaurantId}/fees',
      tags: ['Restaurants', 'publicly-accessible'],
      summary: 'Get Restaurant Fees',
      description: 'Get the fees currently applied to a restaurant in a particular tenant',
      successDescription: 'Success',
    })
    .input(v.object({ tenant: v.string(), restaurantId: v.string() }))
    .output(RestaurantFeesSchema),
  putRestaurantsTenantRestaurantIdFees: oc
    .route({
      method: 'PUT',
      path: '/restaurants/{tenant}/{restaurantId}/fees',
      tags: ['Restaurants', 'publicly-accessible'],
      summary: 'Create or Update Restaurant Fees',
      description: 'Creates or Updates the fees for a restaurant in a particular tenant',
      successDescription: 'Success',
    })
    .input(
      v.object({ tenant: v.string(), restaurantId: v.string(), bagFee: v.optional(FeeSchema) }),
    )
    .output(RestaurantFeesSchema),
  getRestaurantsTenantRestaurantIdMenu: oc
    .route({
      method: 'GET',
      path: '/restaurants/{tenant}/{restaurantId}/menu',
      tags: ['Restaurants', 'publicly-accessible'],
      summary: "Get the latest version of the restaurant's full menu",
      description:
        'The endpoint will return a 301 redirect containing a URL that will grant access to the Menu file. The URL will only be available for a short period of time. The Menu file will be a single document containing the information that Just Eat has and uses to display the Menu on our customer clients. This will include a collection of items, a collection of Categories and a collection of Availabilities for when the items are available. Partners will be able to retrieve the Menu for any Restaurants that they currently manage.',
    })
    .input(v.object({ tenant: v.string(), restaurantId: v.string() })),
  putRestaurantsTenantRestaurantIdMenu: oc
    .route({
      method: 'PUT',
      path: '/restaurants/{tenant}/{restaurantId}/menu',
      tags: ['Restaurants', 'publicly-accessible'],
      summary: 'Create or update a menu',
      description:
        'This will begin an asynchronous process that will lead to that menu becoming live on the Just Eat platform',
      successStatus: 202,
      successDescription: 'Accepted',
    })
    .input(v.object({ tenant: v.string(), restaurantId: v.string() }))
    .output(MenuIngestionResponseSchema),
  getRestaurantsTenantRestaurantIdOrdertimes: oc
    .route({
      method: 'GET',
      path: '/restaurants/{tenant}/{restaurantId}/ordertimes',
      tags: ['publicly-accessible', 'Restaurant OrderTimes'],
      summary: "Get the restaurant's delivery and collection lead times",
      description: 'Get list of the delivery and collection lead times supplied by the restaurant',
      successDescription: 'Success',
    })
    .input(v.object({ tenant: v.string(), restaurantId: v.string() }))
    .output(
      v.pipe(
        v.array(OrderTimeSchema),
        v.maxLength(14),
        v.check((input) => new Set(input).size === input.length),
      ),
    ),
  putRestaurantsTenantRestaurantIdOrdertimesDayOfWeekServiceType: oc
    .route({
      method: 'PUT',
      path: '/restaurants/{tenant}/{restaurantId}/ordertimes/{dayOfWeek}/{serviceType}',
      tags: ['publicly-accessible', 'Restaurant OrderTimes'],
      summary: "Update the restaurant's delivery and collection lead times",
      description: "Update the restaurant's delivery and collection lead times",
      successStatus: 204,
      successDescription: 'Success',
    })
    .input(
      v.object({
        tenant: v.string(),
        restaurantId: v.string(),
        dayOfWeek: v.picklist([
          'Sunday',
          'Monday',
          'Tuesday',
          'Wednesday',
          'Thursday',
          'Friday',
          'Saturday',
        ]),
        serviceType: v.picklist(['Delivery', 'Collection']),
        lowerBoundMinutes: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            v.description('Order time lower bound value, in minutes.'),
          ),
        ),
        upperBoundMinutes: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            v.description('Order time upper bound value, in minutes.'),
          ),
        ),
      }),
    ),
  getRestaurantsTenantRestaurantIdServicetimes: oc
    .route({
      method: 'GET',
      path: '/restaurants/{tenant}/{restaurantId}/servicetimes',
      tags: ['Restaurants', 'publicly-accessible'],
      summary: 'Get service times',
      description:
        'Gets the service times (the weekly times at which a restaurant is in service for delivery or collection) for a restaurant',
      successDescription: "The restaurant's service times",
    })
    .input(v.object({ tenant: v.string(), restaurantId: v.string() }))
    .output(ServiceTimesSchema),
  putRestaurantsTenantRestaurantIdServicetimes: oc
    .route({
      method: 'PUT',
      path: '/restaurants/{tenant}/{restaurantId}/servicetimes',
      tags: ['Restaurants', 'publicly-accessible'],
      summary: 'Create or update service times',
      description:
        'Creates or updates the service times (the weekly times at which a restaurant is in service for delivery or collection) for a restaurant',
      successDescription: 'The new service times',
    })
    .input(
      v.object({
        tenant: v.string(),
        restaurantId: v.string(),
        serviceTimes: v.optional(
          v.pipe(
            ServiceTimesDaysSchema,
            v.description('The desired times at which a restaurant is in service'),
          ),
        ),
      }),
    )
    .output(ServiceTimesSchema),
  getSearchAutocompleteTenant: oc
    .route({
      method: 'GET',
      path: '/search/autocomplete/{tenant}',
      tags: ['Search', 'publicly-accessible'],
      summary: 'Get auto-completed search terms',
      description:
        'Provides auto-completed search terms for restaurants, cuisines and products available in a given location.',
      successDescription: 'Success',
    })
    .input(
      v.object({
        tenant: v.string(),
        searchTerm: v.string(),
        latlong: v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({ type: 'number' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
            ),
          ),
          v.length(2),
        ),
        limit: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
        ),
      }),
    )
    .output(AutoCompleteSearchResponseSchema),
  getSearchRestaurantsTenant: oc
    .route({
      method: 'GET',
      path: '/search/restaurants/{tenant}',
      tags: ['Search', 'publicly-accessible'],
      summary: 'Search restaurants',
      description:
        'Get restaurants available in a given lat-long which match a search term.\r\nMatches can be found against the name, a cuisine or a product.',
      successDescription: 'Success',
    })
    .input(
      v.object({
        tenant: v.string(),
        searchTerm: v.string(),
        latlong: v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({ type: 'number' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
            ),
          ),
          v.length(2),
        ),
        limit: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
        ),
      }),
    )
    .output(RestaurantSearchResponseSchema),
  postSendToPosFailed: oc
    .route({
      method: 'POST',
      path: '/send-to-pos-failed',
      tags: ['Order Webhooks', 'publicly-accessible'],
      summary: 'Send to POS failed',
      description:
        'This webhook will be invoked if we experience an error or timeout in sending an order to the underlying POS / kitchen screen. When notified via this webhook, typically you will perform some form of alerting or backup flow (e.g. ask the operator to enter the order manually into the POS). NOTE: This message contains the `OrderId`, but not the full order. It is assumed that you have stored/cached the full order details earlier in the flow - e.g. via the [/order-ready-for-preparation](#/paths/~1order-ready-for-preparation-sync/post) webhook.',
      successDescription:
        'Respond with a 200 status code to indicate that you have received the notification.',
    })
    .input(SendToPosFailedSchema),
  postV1TenantRestaurantsEventOffline: oc
    .route({
      method: 'POST',
      path: '/v1/{tenant}/restaurants/event/offline',
      tags: ['Restaurant Events', 'publicly-accessible'],
      summary: 'Create Offline Event',
      description:
        'Creates an event for the specified restaurants that indicates a reason for those restaurants to be offline.',
      successStatus: 201,
    })
    .input(
      v.object({
        tenant: v.string(),
        allowRestaurantOverride: v.pipe(
          v.boolean(),
          v.description(
            'Whether a restaurant should be allowed to delete this event, regardless of who raised it.',
          ),
        ),
        category: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'A free text category used to group multiple events. This field is not intended to be used by clients.',
            ),
            v.metadata({ deprecated: true }),
          ),
        ),
        duration: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Either a timespan in the HH:mm format or `untilTomorrow` (this will be the next day at 4:30 am +/- 10 minutes local time). Note if both duration and `endDate` are specified duration takes precedence.',
            ),
          ),
        ),
        endDate: v.optional(
          v.pipe(
            v.nullable(
              v.pipe(
                v.string(),
                v.regex(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
                v.minCodePoints(1),
              ),
            ),
            v.description('ISO 8601 format of the end datetime of the offline event.'),
          ),
        ),
        legacyTempOfflineType: v.optional(LegacyTempOfflineStatusSchema),
        name: v.pipe(v.string(), v.description('Name of the offline event to be created.')),
        reason: v.pipe(v.string(), v.description('The reason for creating the offline event.')),
        restaurantIds: v.pipe(
          v.string(),
          v.description(
            'A comma separated list of the IDs of the restaurants to include in the offline event. No limit to the number accepted by the endpoint, but unexpected behaviour mat occur at more than 500 IDs.',
          ),
        ),
        startDate: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
            v.minCodePoints(1),
          ),
          v.description('ISO 8601 format of the start datetime of the offline event.'),
        ),
      }),
    )
    .output(
      v.pipe(
        v.partial(
          v.object({
            restaurantEventId: v.pipe(
              v.string(),
              v.description('The ID of the offline event created'),
            ),
            restaurantIds: v.pipe(
              v.string(),
              v.description('A CSV of the restaurant IDs added to the offline event'),
            ),
          }),
        ),
        v.metadata({
          examples: [
            { restaurantEventId: '03bff206-d136-405f-b789-95190e9711a4', restaurantIds: '12345' },
          ],
        }),
      ),
    ),
  deleteV1TenantRestaurantsIdEventOffline: oc
    .route({
      method: 'DELETE',
      path: '/v1/{tenant}/restaurants/{id}/event/offline',
      tags: ['Restaurant Events', 'publicly-accessible'],
      summary: 'Delete Offline Event',
      description:
        'Removes specified restaurant from offline events. If role header is `System` or `Operations` only events created by the specified role will be affected. If role header is `Restaurant` then all events that have `allowRestaurantOverride=true` will be affected.',
      successDescription: 'No Events to Delete',
    })
    .input(v.object({ tenant: v.string(), id: v.string() })),
  postTenantOrdersOrderIdQueriesAttempteddelivery: oc
    .route({
      method: 'POST',
      path: '/{tenant}/orders/{orderId}/queries/attempteddelivery',
      tags: ['Attempted Delivery API', 'publicly-accessible'],
      summary: 'Delivery Attempt Failed',
      description:
        "If the customer hasn't answered the door to collect the order, then an attempted delivery event can be created using this endpoint.",
    })
    .input(
      v.object({
        tenant: v.string(),
        orderId: v.string(),
        ReasonCode: v.optional(
          v.pipe(
            v.picklist(['problem_with_address', 'no_answer']),
            v.description('The reason the attempted delivery event was created'),
          ),
        ),
      }),
    ),
  postTenantOrdersOrderIdQueriesAttempteddeliveryResolutionRedeliverorder: oc
    .route({
      method: 'POST',
      path: '/{tenant}/orders/{orderId}/queries/attempteddelivery/resolution/redeliverorder',
      tags: ['Attempted Delivery API', 'publicly-accessible'],
      summary: 'Request Redelivery of the Order',
      description:
        'If the customer responds, then you can trigger the redelivery of an order through this endpoint',
    })
    .input(
      v.object({
        tenant: v.string(),
        orderId: v.string(),
        NewDueDate: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.description('Updated due date for delivery of the order'),
          ),
        ),
        Status: v.optional(
          v.pipe(
            v.picklist(['driver_at_address', 'repreparing']),
            v.description('The current status of the order'),
          ),
        ),
      }),
    ),
}
