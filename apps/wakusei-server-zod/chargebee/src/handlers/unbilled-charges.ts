import { os } from '@orpc/server'
import * as z from 'zod'
import { EstimateSchema, InvoiceSchema, UnbilledChargeSchema } from '../components'

export const postUnbilledChargesUnbilledChargeIdDelete = os
  .route({
    method: 'POST',
    path: '/unbilled_charges/{unbilled-charge-id}/delete',
    tags: ['unbilled_charges'],
    summary: 'Delete an unbilled charge',
    description: 'Use this API to delete an unbilled charge by specifying the id of the charge.\n',
  })
  .input(z.object({ 'unbilled-charge-id': z.string() }))
  .output(
    z
      .object({
        unbilled_charge: UnbilledChargeSchema.meta({
          description: 'Resource object representing unbilled_charge\n',
        }),
      })
      .meta({ examples: [null] }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postUnbilledChargesInvoiceNowEstimate = os
  .route({
    method: 'POST',
    path: '/unbilled_charges/invoice_now_estimate',
    tags: ['unbilled_charges'],
    summary: 'Create an estimate for unbilled charges',
    description:
      'This is similar to the "Create an invoice for unbilled charges" API but no invoice will be created, only an estimate for this operation is created.\n\nIn the estimate response,\n\n* **estimate.invoice_estimates** is an array of **estimate.invoice_estimate**. This has the details of the invoices that will be generated now.\n\n**Note:**\n\n* This API when invoked does not perform the actual operation. It just generates an estimate.\n* Both *subscription_id* and *customer_id* parameters should not be given at the same time.\n',
  })
  .output(
    z
      .object({
        estimate: EstimateSchema.meta({ description: 'Resource object representing estimate\n' }),
      })
      .meta({ examples: [null] }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postUnbilledChargesInvoiceUnbilledCharges = os
  .route({
    method: 'POST',
    path: '/unbilled_charges/invoice_unbilled_charges',
    tags: ['unbilled_charges'],
    summary: 'Create an invoice for unbilled charges',
    description:
      "Use this API to bill the [unbilled charges](https://www.chargebee.com/docs/unbilled-charges.html). Available Credits and Excess Payments will automatically be applied while creating the invoice.\n\nIf the *Auto Collection* is turned on for the particular customer, the invoice will be created in payment_due state and the payment collection will be scheduled immediately.\n\nDuring invoice creation, the PO number for the line items will be filled from the subscription's current PO number, if available.\n\nIf no recurring item is present in the created invoice, the invoice will be marked as recurring=false.\n\nIf consolidated invoicing is enabled and the parameter 'customer_id' is passed, multiple invoices can be created based on the following factors.\n\n* Currency\n* PO number if 'Group by PO number' is enabled\n* Shipping address\n* Auto Collection\n* Payment method\n",
  })
  .output(
    z
      .object({
        invoices: z
          .array(InvoiceSchema.meta({ description: 'Resource object representing invoice\n' }))
          .meta({ description: 'Resource object representing invoice\n', examples: [null] }),
      })
      .meta({ examples: [null] }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getUnbilledCharges = os
  .route({
    method: 'GET',
    path: '/unbilled_charges',
    tags: ['unbilled_charges'],
    summary: 'List unbilled charges',
    description: 'This endpoint lists all the unbilled charges.\n',
  })
  .input(
    z.object({
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32().min(1).max(100),
        )
        .default(10)
        .meta({ examples: [null] })
        .exactOptional(),
      offset: z
        .string()
        .max(1000)
        .meta({ examples: [null] })
        .exactOptional(),
      include_deleted: z
        .stringbool()
        .default(false)
        .meta({ examples: [null] })
        .exactOptional(),
      is_voided: z
        .stringbool()
        .default(false)
        .meta({ examples: [null], deprecated: false })
        .exactOptional(),
      subscription_id: z
        .preprocess(
          (val) => {
            if (typeof val !== 'object' || val === null || Array.isArray(val)) return val
            const out = Object.entries(val).reduce<{ [k: string]: unknown }>(
              (acc, [key, value]) => {
                const name = /^[^[\]]+\[([^\]]+)\]$/u.exec(key)?.[1]
                return name === undefined ? acc : { ...acc, [name]: value }
              },
              {},
            )
            return Object.keys(out).length > 0 ? out : val
          },
          z
            .object({
              is: z
                .string()
                .min(1)
                .meta({ examples: [null] })
                .exactOptional(),
              is_not: z
                .string()
                .min(1)
                .meta({ examples: [null] })
                .exactOptional(),
              starts_with: z
                .string()
                .min(1)
                .meta({ examples: [null] })
                .exactOptional(),
              is_present: z
                .enum(['true', 'false'])
                .meta({ examples: [null] })
                .exactOptional(),
              in: z
                .string()
                .regex(/^\[(.*)(,.*)*\]$/)
                .meta({ examples: [null] })
                .exactOptional(),
              not_in: z
                .string()
                .regex(/^\[(.*)(,.*)*\]$/)
                .meta({ examples: [null] })
                .exactOptional(),
            })
            .meta({ examples: ['5hjdk8nOpd0b12'], deprecated: false }),
        )
        .exactOptional(),
      customer_id: z
        .preprocess(
          (val) => {
            if (typeof val !== 'object' || val === null || Array.isArray(val)) return val
            const out = Object.entries(val).reduce<{ [k: string]: unknown }>(
              (acc, [key, value]) => {
                const name = /^[^[\]]+\[([^\]]+)\]$/u.exec(key)?.[1]
                return name === undefined ? acc : { ...acc, [name]: value }
              },
              {},
            )
            return Object.keys(out).length > 0 ? out : val
          },
          z
            .object({
              is: z
                .string()
                .min(1)
                .meta({ examples: [null] })
                .exactOptional(),
              is_not: z
                .string()
                .min(1)
                .meta({ examples: [null] })
                .exactOptional(),
              starts_with: z
                .string()
                .min(1)
                .meta({ examples: [null] })
                .exactOptional(),
              is_present: z
                .enum(['true', 'false'])
                .meta({ examples: [null] })
                .exactOptional(),
              in: z
                .string()
                .regex(/^\[(.*)(,.*)*\]$/)
                .meta({ examples: [null] })
                .exactOptional(),
              not_in: z
                .string()
                .regex(/^\[(.*)(,.*)*\]$/)
                .meta({ examples: [null] })
                .exactOptional(),
            })
            .meta({ examples: ['5hjdk8nOpd0b12'], deprecated: false }),
        )
        .exactOptional(),
    }),
  )
  .output(
    z
      .object({
        list: z
          .array(
            z
              .object({
                unbilled_charge: UnbilledChargeSchema.meta({
                  description: 'Resource object representing unbilled_charge',
                }),
              })
              .meta({ examples: [null] }),
          )
          .meta({ examples: [null] }),
        next_offset: z
          .string()
          .max(1000)
          .meta({
            description:
              'This attribute is returned only if more resources are present. To fetch the next set of resources use this value for the input parameter `offset`.\n',
            examples: [null],
          })
          .exactOptional(),
      })
      .meta({ examples: [null] }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postUnbilledCharges = os
  .route({
    method: 'POST',
    path: '/unbilled_charges',
    tags: ['unbilled_charges'],
    summary: 'Create unbilled charges for item subscription',
    description: 'This endpoint creates unbilled charges for a subscription.\n',
  })
  .output(
    z
      .object({
        unbilled_charges: z
          .array(
            UnbilledChargeSchema.meta({
              description: 'Resource object representing unbilled_charge',
            }),
          )
          .meta({
            description: 'Resource object representing unbilled_charge\n',
            examples: [null],
          }),
      })
      .meta({ examples: [null] }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
