import { os } from '@orpc/server'
import * as v from 'valibot'
import {
  BulkDeliveryDetailsListSchema,
  LocationSchema,
  OrderRequestV2Schema,
  VehicleDetailsSchema,
} from '../components'

export const postOrders = os
  .route({
    method: 'POST',
    path: '/orders',
    tags: ['Order API', 'publicly-accessible'],
    summary: 'Create order',
    description: 'Create order',
    successStatus: 201,
  })
  .input(OrderRequestV2Schema)
  .output(v.partial(v.object({ OrderId: v.string() })))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putOrdersDeliverystateDriverlocation = os
  .route({
    method: 'PUT',
    path: '/orders/deliverystate/driverlocation',
    tags: ['Order Delivery API', 'publicly-accessible'],
    summary: 'Update current driver locations (bulk upload)',
    description: 'Current driver location (bulk upload)',
  })
  .input(BulkDeliveryDetailsListSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putOrdersOrderIdAccept = os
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
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putOrdersOrderIdCancel = os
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
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postOrdersOrderIdComplete = os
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
  .input(v.object({ orderId: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putOrdersOrderIdDeliverystateAtdeliveryaddress = os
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
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putOrdersOrderIdDeliverystateAtrestaurant = os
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
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putOrdersOrderIdDeliverystateAtrestauranteta = os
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
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putOrdersOrderIdDeliverystateDelivered = os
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
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putOrdersOrderIdDeliverystateDriverassigned = os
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
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putOrdersOrderIdDeliverystateDriverlocation = os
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
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putOrdersOrderIdDeliverystateDriverunassigned = os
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
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putOrdersOrderIdDeliverystateOnitsway = os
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
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putOrdersOrderIdDuedate = os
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
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putOrdersOrderIdIgnore = os
  .route({
    method: 'PUT',
    path: '/orders/{orderId}/ignore',
    tags: ['Order Acceptance API', 'publicly-accessible'],
    summary: 'Ignore order',
    description:
      "Call when an order has been ignored by restaurant. An order can only be ignored if it hasn't previously been accepted, rejected, cancelled or ignored",
  })
  .input(v.object({ orderId: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postOrdersOrderIdReadyforcollection = os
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
  .input(v.object({ orderId: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putOrdersOrderIdReject = os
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
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postOrdersTenantOrderIdConsumerqueriesLateorderRestaurantresponse = os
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
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postOrdersTenantOrderIdConsumerqueriesLateordercompensationRestaurantresponse = os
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
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postOrdersTenantOrderIdRestaurantqueriesCompensation = os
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
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
