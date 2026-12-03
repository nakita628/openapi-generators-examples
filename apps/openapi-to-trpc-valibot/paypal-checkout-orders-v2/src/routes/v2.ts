import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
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
      v.object({
        id: v.pipe(v.string(), v.regex(/^[A-Z0-9]+$/), v.minCodePoints(1), v.maxCodePoints(36)),
        fields: v.optional(
          v.pipe(v.string(), v.regex(/^[a-z_]*$/), v.minCodePoints(0), v.maxCodePoints(2147483647)),
        ),
      }),
    )
    .output(OrderSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV2CheckoutOrdersId: t.procedure
    .input(
      v.object({
        id: v.pipe(v.string(), v.regex(/^[A-Z0-9]+$/), v.minCodePoints(1), v.maxCodePoints(36)),
        body: PatchRequestSchema,
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2CheckoutOrdersIdConfirmPaymentSource: t.procedure
    .input(
      v.object({
        id: v.pipe(v.string(), v.regex(/^[A-Z0-9]+$/), v.minCodePoints(1), v.maxCodePoints(36)),
        payment_source: PaymentSourceSchema,
        application_context: v.optional(OrderConfirmApplicationContextSchema),
      }),
    )
    .output(OrderSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2CheckoutOrdersIdAuthorize: t.procedure
    .input(
      v.object({
        id: v.pipe(v.string(), v.regex(/^[A-Z0-9]+$/), v.minCodePoints(1), v.maxCodePoints(36)),
        payment_source: v.optional(
          v.intersect([
            PaymentSourceSchema,
            v.pipe(
              v.any(),
              v.description(
                'The source of payment for the order, which can be a token or a card. Use this object only if you have not redirected the user after order creation to approve the payment. In such cases, the user-selected payment method in the PayPal flow is implicitly used.',
              ),
            ),
          ]),
        ),
      }),
    )
    .output(OrderAuthorizeResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2CheckoutOrdersIdCapture: t.procedure
    .input(
      v.object({
        id: v.pipe(v.string(), v.regex(/^[A-Z0-9]+$/), v.minCodePoints(1), v.maxCodePoints(36)),
        payment_source: v.optional(
          v.intersect([
            PaymentSourceSchema,
            v.custom<unknown>(
              (input) =>
                !v.safeParse(
                  v.union([
                    v.any(),
                    v.any(),
                    v.any(),
                    v.any(),
                    v.any(),
                    v.any(),
                    v.any(),
                    v.any(),
                    v.any(),
                    v.any(),
                    v.any(),
                    v.any(),
                    v.any(),
                    v.any(),
                    v.any(),
                    v.any(),
                    v.any(),
                    v.any(),
                    v.any(),
                    v.any(),
                    v.any(),
                    v.any(),
                    v.any(),
                    v.any(),
                    v.any(),
                    v.any(),
                    v.any(),
                    v.any(),
                    v.any(),
                    v.any(),
                    v.any(),
                    v.any(),
                    v.any(),
                    v.any(),
                    v.any(),
                    v.any(),
                    v.any(),
                    v.any(),
                    v.any(),
                  ]),
                  input,
                ).success,
            ),
          ]),
        ),
      }),
    )
    .output(OrderSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2CheckoutOrdersIdTrack: t.procedure
    .input(
      v.object({
        id: v.pipe(v.string(), v.regex(/^[A-Z0-9]+$/), v.minCodePoints(1), v.maxCodePoints(36)),
        body: OrderTrackerRequestSchema,
      }),
    )
    .output(OrderSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV2CheckoutOrdersIdTrackersTrackerId: t.procedure
    .input(
      v.object({
        id: v.pipe(v.string(), v.regex(/^[A-Z0-9]+$/), v.minCodePoints(1), v.maxCodePoints(36)),
        tracker_id: v.pipe(
          v.string(),
          v.regex(/^[A-Z0-9]+$/),
          v.minCodePoints(1),
          v.maxCodePoints(36),
        ),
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
