import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  OrderAuthorizeResponseSchema,
  OrderConfirmApplicationContextSchema,
  OrderRequestSchema,
  OrderSchema,
  OrderTrackerRequestSchema,
  OrderUpdateCallbackRequestSchema,
  OrderUpdateCallbackResponseSchema,
  PatchRequestSchema,
  PaymentSourceSchema,
} from '../components'

const t = initTRPC.create()

export const v2Router = t.router({
  postV2CheckoutOrders: t.procedure
    .input(OrderRequestSchema)
    .output(OrderSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2CheckoutOrdersId: t.procedure
    .input(
      z.object({
        id: z
          .string()
          .regex(/^[A-Z0-9]+$/)
          .min(1)
          .max(36),
        fields: z
          .string()
          .regex(/^[a-z_]*$/)
          .min(0)
          .max(2147483647)
          .exactOptional(),
      }),
    )
    .output(OrderSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV2CheckoutOrdersId: t.procedure
    .input(
      z.object({
        id: z
          .string()
          .regex(/^[A-Z0-9]+$/)
          .min(1)
          .max(36),
        body: PatchRequestSchema,
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2CheckoutOrdersIdConfirmPaymentSource: t.procedure
    .input(
      z.object({
        id: z
          .string()
          .regex(/^[A-Z0-9]+$/)
          .min(1)
          .max(36),
        payment_source: PaymentSourceSchema,
        application_context: OrderConfirmApplicationContextSchema.exactOptional(),
      }),
    )
    .output(OrderSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2CheckoutOrdersIdAuthorize: t.procedure
    .input(
      z.object({
        id: z
          .string()
          .regex(/^[A-Z0-9]+$/)
          .min(1)
          .max(36),
        payment_source: z
          .intersection(
            PaymentSourceSchema,
            z
              .any()
              .meta({
                description:
                  'The source of payment for the order, which can be a token or a card. Use this object only if you have not redirected the user after order creation to approve the payment. In such cases, the user-selected payment method in the PayPal flow is implicitly used.',
              }),
          )
          .exactOptional(),
      }),
    )
    .output(OrderAuthorizeResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2CheckoutOrdersIdCapture: t.procedure
    .input(
      z.object({
        id: z
          .string()
          .regex(/^[A-Z0-9]+$/)
          .min(1)
          .max(36),
        payment_source: z
          .intersection(
            PaymentSourceSchema,
            z
              .any()
              .refine(
                (val) =>
                  !z
                    .union([
                      z.any(),
                      z.any(),
                      z.any(),
                      z.any(),
                      z.any(),
                      z.any(),
                      z.any(),
                      z.any(),
                      z.any(),
                      z.any(),
                      z.any(),
                      z.any(),
                      z.any(),
                      z.any(),
                      z.any(),
                      z.any(),
                      z.any(),
                      z.any(),
                      z.any(),
                      z.any(),
                      z.any(),
                      z.any(),
                      z.any(),
                      z.any(),
                      z.any(),
                      z.any(),
                      z.any(),
                      z.any(),
                      z.any(),
                      z.any(),
                      z.any(),
                      z.any(),
                      z.any(),
                      z.any(),
                      z.any(),
                      z.any(),
                      z.any(),
                      z.any(),
                      z.any(),
                    ])
                    .safeParse(val).success,
              ),
          )
          .exactOptional(),
      }),
    )
    .output(OrderSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2CheckoutOrdersIdTrack: t.procedure
    .input(
      z.object({
        id: z
          .string()
          .regex(/^[A-Z0-9]+$/)
          .min(1)
          .max(36),
        body: OrderTrackerRequestSchema,
      }),
    )
    .output(OrderSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV2CheckoutOrdersIdTrackersTrackerId: t.procedure
    .input(
      z.object({
        id: z
          .string()
          .regex(/^[A-Z0-9]+$/)
          .min(1)
          .max(36),
        tracker_id: z
          .string()
          .regex(/^[A-Z0-9]+$/)
          .min(1)
          .max(36),
        body: PatchRequestSchema,
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2CheckoutOrdersOrderUpdateCallback: t.procedure
    .input(OrderUpdateCallbackRequestSchema)
    .output(OrderUpdateCallbackResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
