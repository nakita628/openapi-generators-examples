import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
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
    .output(z.object({ OrderId: z.string().exactOptional() }))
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
      z.object({
        orderId: z.string(),
        TimeAcceptedFor: z.iso.datetime({ offset: true }).exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putOrdersOrderIdCancel: t.procedure
    .input(
      z.object({
        orderId: z.string(),
        Message: z
          .string()
          .meta({ description: 'Reason why this order is being cancelled.' })
          .exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOrdersOrderIdComplete: t.procedure.input(z.object({ orderId: z.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  putOrdersOrderIdDeliverystateAtdeliveryaddress: t.procedure
    .input(
      z.object({
        orderId: z.string(),
        Location: LocationSchema.exactOptional(),
        TimeStampWithUtcOffset: z.iso
          .datetime({ offset: true })
          .meta({ description: 'This should represent the delivery detailed updated timestamp.' })
          .exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putOrdersOrderIdDeliverystateAtrestaurant: t.procedure
    .input(
      z.object({
        orderId: z.string(),
        EtaAtDeliveryAddress: z.iso
          .datetime({ offset: true })
          .meta({
            description:
              "This should represent the delivery partner's best guess at when the driver will arrive at the delivery address.",
          })
          .exactOptional(),
        Location: LocationSchema.exactOptional(),
        TimeStampWithUtcOffset: z.iso
          .datetime({ offset: true })
          .meta({ description: 'This should represent the Eta calculated timestamp.' })
          .exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putOrdersOrderIdDeliverystateAtrestauranteta: t.procedure
    .input(
      z.object({
        orderId: z.string(),
        bestGuess: z.iso
          .datetime({ offset: true })
          .meta({
            description:
              "This should represent the delivery partner's best guess at when the driver will arrive at the restaurant.",
          })
          .exactOptional(),
        estimatedAt: z.iso
          .datetime({ offset: true })
          .meta({ description: 'This is the time at which you are doing the estimation' })
          .exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putOrdersOrderIdDeliverystateDelivered: t.procedure
    .input(
      z.object({
        orderId: z.string(),
        Location: LocationSchema.exactOptional(),
        TimeStampWithUtcOffset: z.iso
          .datetime({ offset: true })
          .meta({ description: 'This should represent the delivery detailed updated timestamp.' })
          .exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putOrdersOrderIdDeliverystateDriverassigned: t.procedure
    .input(
      z.object({
        orderId: z.string(),
        DriverContactNumber: z
          .string()
          .meta({
            description: "This should represent the driver's contact number.",
            examples: ['07123456789'],
          })
          .exactOptional(),
        DriverName: z
          .string()
          .meta({ description: "This should represent the driver's name.", examples: ['David'] })
          .exactOptional(),
        EtaAtDeliveryAddress: z.iso
          .datetime({ offset: true })
          .meta({
            description:
              "This should represent the delivery partner's best guess at when the driver will arrive at the delivery address.",
            examples: ['2020-12-25T16:45:28.7537228+00:00'],
          })
          .exactOptional(),
        EtaAtRestaurant: z.iso
          .datetime({ offset: true })
          .meta({
            description:
              "This should represent the delivery partner's best guess at when the driver will arrive at the restaurant. In other words, it should not just contain the pick-up time initially requested by Just Eat.",
            examples: ['2020-12-25T15:30:28.7537228+00:00'],
          })
          .exactOptional(),
        Location: LocationSchema.exactOptional(),
        TimeStampWithUtcOffset: z.iso
          .datetime({ offset: true })
          .meta({
            description: 'This should represent the driver assigned timestamp.',
            examples: ['2020-12-25T15:45:28.7537228+00:00'],
          })
          .exactOptional(),
        VehicleDetails: VehicleDetailsSchema.exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putOrdersOrderIdDeliverystateDriverlocation: t.procedure
    .input(
      z.object({
        orderId: z.string(),
        EtaAtDeliveryAddress: z.iso
          .datetime({ offset: true })
          .meta({
            description:
              "This should represent the delivery partner's best guess at when the driver will arrive at the delivery address.",
            examples: ['2020-12-25T16:45:28.7537228+00:00'],
          })
          .exactOptional(),
        EtaAtRestaurant: z.iso
          .datetime({ offset: true })
          .meta({
            description:
              "This should represent the delivery partner's best guess at when the driver will arrive at the restaurant.",
            examples: ['2020-12-25T16:30:28.7537228+00:00'],
          })
          .exactOptional(),
        Location: LocationSchema.meta({
          examples: [
            {
              Accuracy: 12.814,
              Heading: 357.10382,
              Latitude: 51.51641,
              Longitude: -0.103198,
              Speed: 8.68,
            },
          ],
        }).exactOptional(),
        TimeStampWithUtcOffset: z.iso
          .datetime({ offset: true })
          .meta({
            description: 'This should represent the location updated timestamp.',
            examples: ['2020-12-25T15:45:28.7537228+00:00'],
          })
          .exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putOrdersOrderIdDeliverystateDriverunassigned: t.procedure
    .input(
      z.object({
        orderId: z.string(),
        Comment: z
          .string()
          .meta({
            description: 'This should represent the comment on the unassignment.',
            examples: ['Order was not ready'],
          })
          .exactOptional(),
        DriverContactNumber: z
          .string()
          .meta({
            description: "This should represent the driver's contact number.",
            examples: ['07123456789'],
          })
          .exactOptional(),
        DriverName: z
          .string()
          .meta({
            description: "This should represent the driver's name.",
            examples: ['David McDriverson'],
          })
          .exactOptional(),
        EtaAtDeliveryAddress: z.iso
          .datetime({ offset: true })
          .meta({
            description:
              "This should represent the delivery partner's best guess at when the driver will arrive at the delivery address.",
            examples: ['2020-12-25T16:45:28.7537228+00:00'],
          })
          .exactOptional(),
        EtaAtRestaurant: z.iso
          .datetime({ offset: true })
          .meta({
            description:
              "This should represent the delivery partner's best guess at when the driver will arrive at the restaurant. In other words, it should not just contain the pick-up time initially requested by Just Eat.",
            examples: ['2020-12-25T16:30:28.7537228+00:00'],
          })
          .exactOptional(),
        'Location:': LocationSchema.meta({
          description:
            "This should represent the driver's geographic location (longitude and latitude)",
        }).exactOptional(),
        Reason: z
          .string()
          .meta({
            description:
              "This should represent the delivery partner's reason for unassigning themselves from the order.",
            examples: ['package_not_ready'],
          })
          .exactOptional(),
        TimeStampWithUtcOffset: z.iso
          .datetime({ offset: true })
          .meta({
            description: 'This should represent the driver unassigned timestamp.',
            examples: ['2020-12-25T15:30:28.7537228+00:00'],
          })
          .exactOptional(),
        UnassignedBy: z
          .string()
          .meta({
            description: 'This should represent the actor who triggered unassignment.',
            examples: ['operation'],
          })
          .exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putOrdersOrderIdDeliverystateOnitsway: t.procedure
    .input(
      z.object({
        orderId: z.string(),
        EstimatedArrivalTime: z.iso
          .datetime({ offset: true })
          .meta({
            description:
              "This should represent the delivery partner's best guess at when the driver will arrive at the customer's address. In other words, it should not just contain the delivery time initially requested by Just Eat.",
            examples: ['2020-12-25T16:45:28.7537228+00:00'],
          })
          .exactOptional(),
        Location: LocationSchema.exactOptional(),
        TimeStampWithUtcOffset: z.iso
          .datetime({ offset: true })
          .meta({
            description: 'This should represent the driver on its ways timestamp.',
            examples: ['2020-12-25T15:30:28.7537228+00:00'],
          })
          .exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putOrdersOrderIdDuedate: t.procedure
    .input(
      z.object({
        orderId: z.string(),
        DueDate: z.iso
          .datetime({ offset: true })
          .meta({ description: 'The updated ETA for the order' })
          .exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putOrdersOrderIdIgnore: t.procedure.input(z.object({ orderId: z.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postOrdersOrderIdReadyforcollection: t.procedure
    .input(z.object({ orderId: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putOrdersOrderIdReject: t.procedure
    .input(
      z.object({
        orderId: z.string(),
        Message: z
          .string()
          .meta({ description: 'Reason why this order is being rejected.' })
          .exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOrdersTenantOrderIdConsumerqueriesLateorderRestaurantresponse: t.procedure
    .input(
      z.object({
        tenant: z.string(),
        orderId: z.string(),
        additionalDeliveryTimeToAddMinutes: z
          .int()
          .meta({
            description: 'The amount of time to add to the current delivery estimate in minutes',
          })
          .exactOptional(),
        lateOrderStatus: z
          .enum(['Preparing', 'OnItsWay', 'Delivered'])
          .meta({ description: 'The updated later order query status' })
          .exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOrdersTenantOrderIdConsumerqueriesLateordercompensationRestaurantresponse: t.procedure
    .input(
      z.object({
        tenant: z.string(),
        orderId: z.string(),
        acceptedAmount: z
          .int()
          .meta({
            description:
              'The monetary amount of compensation granted, in cents/pence. Required when `isAccepted = true`.',
          })
          .exactOptional(),
        isAccepted: z
          .boolean()
          .meta({
            description:
              'Flag to indicate whether a compensation request has been accepted or rejected.',
          })
          .exactOptional(),
        rejectedReasonCode: z
          .enum([
            'BadTraffic',
            'BadWeather',
            'BusierThanExpected',
            'CompensatedWithItem',
            'NoReason',
          ])
          .meta({
            description:
              "\n- `BadTraffic` : The driver was stuck in heavy traffic, sorry.\n- `BadWeather` : The bad weather was delaying our deliveries, sorry.\n- `BusierThanExpected` : Our restaurant was busier than we expected.\n- `CompensatedWithItem` : We gave you something from the menu free of charge to make up for it.\n- `NoReason` : We're really sorry your order was late. We hope you enjoyed your food.",
          })
          .exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOrdersTenantOrderIdRestaurantqueriesCompensation: t.procedure
    .input(
      z.object({
        tenant: z.string(),
        orderId: z.string(),
        Comments: z
          .string()
          .meta({ description: 'Any other comments to add to the request' })
          .exactOptional(),
        ReasonCode: z
          .enum(['NotSet', 'BeingPrepared', 'OnItsWay', 'Delivered', 'Unknown'])
          .meta({ description: 'The reason why compensation is due' })
          .exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
