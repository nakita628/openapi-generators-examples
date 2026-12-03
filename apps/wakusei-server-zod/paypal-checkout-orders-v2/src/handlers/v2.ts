import { os } from '@orpc/server'
import * as z from 'zod'
import {
  OrderAuthorizeResponseSchema,
  OrderConfirmApplicationContextSchema,
  OrderRequestSchema,
  OrderSchema,
  OrderUpdateCallbackRequestSchema,
  OrderUpdateCallbackResponseSchema,
  PaymentSourceSchema,
} from '../components'

export const postV2CheckoutOrders = os
  .route({
    method: 'POST',
    path: '/v2/checkout/orders',
    tags: ['orders'],
    summary: 'Create order',
    description:
      'Creates an order. Merchants and partners can add Level 2 and 3 data to payments to reduce risk and payment processing costs. For more information about processing payments, see <a href="https://developer.paypal.com/docs/checkout/advanced/processing/">checkout</a> or <a href="https://developer.paypal.com/docs/multiparty/checkout/advanced/processing/">multiparty checkout</a>.<blockquote><strong>Note:</strong> For error handling and troubleshooting, see <a href="https://developer.paypal.com/api/rest/reference/orders/v2/errors/#create-order">Orders v2 errors</a>.</blockquote>',
    successDescription:
      'A successful response to an idempotent request returns the HTTP `200 OK` status code with a JSON response body that shows order details.',
  })
  .input(OrderRequestSchema)
  .output(OrderSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV2CheckoutOrdersId = os
  .route({
    method: 'GET',
    path: '/v2/checkout/orders/{id}',
    tags: ['orders'],
    summary: 'Show order details',
    description:
      'Shows details for an order, by ID.<blockquote><strong>Note:</strong> For error handling and troubleshooting, see <a href="https://developer.paypal.com/api/rest/reference/orders/v2/errors/#get-order">Orders v2 errors</a>.</blockquote>',
    successDescription:
      'A successful request returns the HTTP `200 OK` status code and a JSON response body that shows order details.',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchV2CheckoutOrdersId = os
  .route({
    method: 'PATCH',
    path: '/v2/checkout/orders/{id}',
    tags: ['orders'],
    summary: 'Update order',
    description:
      'Updates an order with a `CREATED` or `APPROVED` status. You cannot update an order with the `COMPLETED` status.<br/><br/>To make an update, you must provide a `reference_id`. If you omit this value with an order that contains only one purchase unit, PayPal sets the value to `default` which enables you to use the path: <code>\\"/purchase_units/@reference_id==\'default\'/{attribute-or-object}\\"</code>. Merchants and partners can add Level 2 and 3 data to payments to reduce risk and payment processing costs. For more information about processing payments, see <a href="https://developer.paypal.com/docs/checkout/advanced/processing/">checkout</a> or <a href="https://developer.paypal.com/docs/multiparty/checkout/advanced/processing/">multiparty checkout</a>.<blockquote><strong>Note:</strong> For error handling and troubleshooting, see <a href="https://developer.paypal.com/api/rest/reference/orders/v2/errors/#patch-order">Orders v2 errors</a>.</blockquote>Patchable attributes or objects:<br/><br/><table><thead><th>Attribute</th><th>Op</th><th>Notes</th></thead><tbody><tr><td><code>intent</code></td><td>replace</td><td></td></tr><tr><td><code>payer</code></td><td>replace, add</td><td>Using replace op for <code>payer</code> will replace the whole <code>payer</code> object with the value sent in request.</td></tr><tr><td><code>purchase_units</code></td><td>replace, add</td><td></td></tr><tr><td><code>purchase_units[].custom_id</code></td><td>replace, add, remove</td><td></td></tr><tr><td><code>purchase_units[].description</code></td><td>replace, add, remove</td><td></td></tr><tr><td><code>purchase_units[].payee.email</code></td><td>replace</td><td></td></tr><tr><td><code>purchase_units[].shipping.name</code></td><td>replace, add</td><td></td></tr><tr><td><code>purchase_units[].shipping.email_address</code></td><td>replace, add</td><td></td></tr><tr><td><code>purchase_units[].shipping.phone_number</code></td><td>replace, add</td><td></td></tr><tr><td><code>purchase_units[].shipping.options</code></td><td>replace, add</td><td></td></tr><tr><td><code>purchase_units[].shipping.address</code></td><td>replace, add</td><td></td></tr><tr><td><code>purchase_units[].shipping.type</code></td><td>replace, add</td><td></td></tr><tr><td><code>purchase_units[].soft_descriptor</code></td><td>replace, remove</td><td></td></tr><tr><td><code>purchase_units[].amount</code></td><td>replace</td><td></td></tr><tr><td><code>purchase_units[].items</code></td><td>replace, add, remove</td><td></td></tr><tr><td><code>purchase_units[].invoice_id</code></td><td>replace, add, remove</td><td></td></tr><tr><td><code>purchase_units[].payment_instruction</code></td><td>replace</td><td></td></tr><tr><td><code>purchase_units[].payment_instruction.disbursement_mode</code></td><td>replace</td><td>By default, <code>disbursement_mode</code> is <code>INSTANT</code>.</td></tr><tr><td><code>purchase_units[].payment_instruction.payee_receivable_fx_rate_id</code></td><td>replace, add, remove</td><td></td></tr><tr><td><code>purchase_units[].payment_instruction.platform_fees</code></td><td>replace, add, remove</td><td></td></tr><tr><td><code>purchase_units[].supplementary_data.airline</code></td><td>replace, add, remove</td><td></td></tr><tr><td><code>purchase_units[].supplementary_data.card</code></td><td>replace, add, remove</td><td></td></tr><tr><td><code>application_context.client_configuration</code></td><td>replace, add</td><td></td></tr></tbody></table>',
    successStatus: 204,
    successDescription: 'No Content.',
  })
  .input(
    z.object({
      id: z
        .string()
        .regex(/^[A-Z0-9]+$/)
        .min(1)
        .max(36),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV2CheckoutOrdersIdConfirmPaymentSource = os
  .route({
    method: 'POST',
    path: '/v2/checkout/orders/{id}/confirm-payment-source',
    tags: ['orders'],
    summary: 'Confirm the Order',
    description:
      'Payer confirms their intent to pay for the the Order with the given payment source.',
    successDescription:
      'A successful request indicates that the payment source was added to the Order. A successful request returns the HTTP `200 OK` status code with a JSON response body that shows order details.',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV2CheckoutOrdersIdAuthorize = os
  .route({
    method: 'POST',
    path: '/v2/checkout/orders/{id}/authorize',
    tags: ['orders'],
    summary: 'Authorize payment for order',
    description:
      'Authorizes payment for an order. To successfully authorize payment for an order, the buyer must first approve the order or a valid payment_source must be provided in the request. A buyer can approve the order upon being redirected to the rel:approve URL that was returned in the HATEOAS links in the create order response.<blockquote><strong>Note:</strong> For error handling and troubleshooting, see <a href="https://developer.paypal.com/api/rest/reference/orders/v2/errors/#authorize-order">Orders v2 errors</a>.</blockquote>',
    successDescription:
      'A successful response to an idempotent request returns the HTTP `200 OK` status code with a JSON response body that shows authorized payment details.',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV2CheckoutOrdersIdCapture = os
  .route({
    method: 'POST',
    path: '/v2/checkout/orders/{id}/capture',
    tags: ['orders'],
    summary: 'Capture payment for order',
    description:
      'Captures payment for an order. To successfully capture payment for an order, the buyer must first approve the order or a valid payment_source must be provided in the request. A buyer can approve the order upon being redirected to the rel:approve URL that was returned in the HATEOAS links in the create order response.<blockquote><strong>Note:</strong> For error handling and troubleshooting, see <a href="https://developer.paypal.com/api/rest/reference/orders/v2/errors/#capture-order">Orders v2 errors</a>.</blockquote>',
    successDescription:
      'A successful response to an idempotent request returns the HTTP `200 OK` status code with a JSON response body that shows captured payment details.',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV2CheckoutOrdersIdTrack = os
  .route({
    method: 'POST',
    path: '/v2/checkout/orders/{id}/track',
    tags: ['orders'],
    summary: 'Add tracking information for an Order.',
    description: 'Adds tracking information for an Order.',
    successDescription:
      'A successful response to an idempotent request returns the HTTP `200 OK` status code with a JSON response body that shows tracker details.',
  })
  .input(
    z.object({
      id: z
        .string()
        .regex(/^[A-Z0-9]+$/)
        .min(1)
        .max(36),
    }),
  )
  .output(OrderSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchV2CheckoutOrdersIdTrackersTrackerId = os
  .route({
    method: 'PATCH',
    path: '/v2/checkout/orders/{id}/trackers/{tracker_id}',
    tags: ['trackers'],
    summary: 'Update or cancel tracking information for an order',
    description:
      'Updates or cancels the tracking information for a PayPal order, by ID. Updatable attributes or objects:<br/><br/><table><thead><th>Attribute</th><th>Op</th><th>Notes</th></thead><tbody></tr><tr><td><code>items</code></td><td>replace</td><td>Using replace op for <code>items</code> will replace the entire <code>items</code> object with the value sent in request.</td></tr><tr><td><code>notify_payer</code></td><td>replace, add</td><td></td></tr><tr><td><code>status</code></td><td>replace</td><td>Only patching status to CANCELLED is currently supported.</td></tr></tbody></table>',
    successStatus: 204,
    successDescription: 'No Content.',
  })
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
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV2CheckoutOrdersOrderUpdateCallback = os
  .route({
    method: 'POST',
    path: '/v2/checkout/orders/order-update-callback',
    tags: ['externalcallback'],
    summary: 'Receive updated order information via callback URL',
    description:
      "The documentation for this 'endpoint' is different from the other endpoints under v2 Orders. For this endpoint the role of client and server is reversed. The client sending the request is PayPal, and the server sending the response is the merchant. In the request, PayPal will send the buyer's redacted shipping address and selected shipping option to the callback URL defined the create order request. The response from the merchant will update the Orders resource.",
    successDescription: 'The callback to merchant was successful.',
  })
  .input(OrderUpdateCallbackRequestSchema)
  .output(OrderUpdateCallbackResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
