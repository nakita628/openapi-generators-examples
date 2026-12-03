import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import {
  BulkDeliveryDetailsListSchema,
  LocationSchema,
  OrderRequestV2Schema,
  VehicleDetailsSchema,
} from '../components'

const t = initTRPC.create()

export const ordersRouter = t.router({
  postOrders: t.procedure
    .input(OrderRequestV2Schema)
    .output(v.partial(v.object({ OrderId: v.string() })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putOrdersDeliverystateDriverlocation: t.procedure
    .input(BulkDeliveryDetailsListSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putOrdersOrderIdAccept: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putOrdersOrderIdCancel: t.procedure
    .input(
      v.object({
        orderId: v.string(),
        Message: v.optional(
          v.pipe(v.string(), v.description('Reason why this order is being cancelled.')),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOrdersOrderIdComplete: t.procedure.input(v.object({ orderId: v.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  putOrdersOrderIdDeliverystateAtdeliveryaddress: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putOrdersOrderIdDeliverystateAtrestaurant: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putOrdersOrderIdDeliverystateAtrestauranteta: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putOrdersOrderIdDeliverystateDelivered: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putOrdersOrderIdDeliverystateDriverassigned: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putOrdersOrderIdDeliverystateDriverlocation: t.procedure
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
        Location: v.optional(
          v.pipe(
            LocationSchema,
            v.metadata({
              examples: [
                {
                  Accuracy: 12.814,
                  Heading: 357.10382,
                  Latitude: 51.51641,
                  Longitude: -0.103198,
                  Speed: 8.68,
                },
              ],
            }),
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
            v.description('This should represent the location updated timestamp.'),
            v.metadata({ examples: ['2020-12-25T15:45:28.7537228+00:00'] }),
          ),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putOrdersOrderIdDeliverystateDriverunassigned: t.procedure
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
        'Location:': v.optional(
          v.pipe(
            LocationSchema,
            v.description(
              "This should represent the driver's geographic location (longitude and latitude)",
            ),
          ),
        ),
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putOrdersOrderIdDeliverystateOnitsway: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putOrdersOrderIdDuedate: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putOrdersOrderIdIgnore: t.procedure.input(v.object({ orderId: v.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postOrdersOrderIdReadyforcollection: t.procedure
    .input(v.object({ orderId: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putOrdersOrderIdReject: t.procedure
    .input(
      v.object({
        orderId: v.string(),
        Message: v.optional(
          v.pipe(v.string(), v.description('Reason why this order is being rejected.')),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOrdersTenantOrderIdConsumerqueriesLateorderRestaurantresponse: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOrdersTenantOrderIdConsumerqueriesLateordercompensationRestaurantresponse: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOrdersTenantOrderIdRestaurantqueriesCompensation: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
