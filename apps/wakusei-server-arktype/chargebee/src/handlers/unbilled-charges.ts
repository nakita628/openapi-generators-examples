import { os } from '@orpc/server'
import { type } from 'arktype'
import { EstimateSchema, InvoiceSchema, UnbilledChargeSchema } from '../components'

export const postUnbilledChargesUnbilledChargeIdDelete = os
  .route({
    method: 'POST',
    path: '/unbilled_charges/{unbilled-charge-id}/delete',
    tags: ['unbilled_charges'],
    summary: 'Delete an unbilled charge',
    description: 'Use this API to delete an unbilled charge by specifying the id of the charge.\n',
  })
  .input(type({ 'unbilled-charge-id': type('string') }))
  .output(
    type({
      unbilled_charge: UnbilledChargeSchema.describe(
        'Resource object representing unbilled_charge\n',
      ),
    }),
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
  .output(type({ estimate: EstimateSchema.describe('Resource object representing estimate\n') }))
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
    type({
      invoices: type(InvoiceSchema.describe('Resource object representing invoice\n'))
        .array()
        .describe('Resource object representing invoice\n'),
    }),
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
    type({
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to(
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 100',
        ),
      'offset?': type('string').narrow(
        (data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters'),
      ),
      'include_deleted?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'is_voided?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'subscription_id?': type('unknown').pipe(
        (data) => {
          if (typeof data !== 'object' || data === null || Array.isArray(data)) return data
          const out = Object.entries(data).reduce<{ [k: string]: unknown }>((acc, [key, value]) => {
            const name = /^[^[\]]+\[([^\]]+)\]$/u.exec(key)?.[1]
            return name === undefined ? acc : { ...acc, [name]: value }
          }, {})
          return Object.keys(out).length > 0 ? out : data
        },
        type({
          'is?': type('string').narrow(
            (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
          ),
          'is_not?': type('string').narrow(
            (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
          ),
          'starts_with?': type('string').narrow(
            (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
          ),
          'is_present?': "'true' | 'false'",
          'in?': type('string').and(/^\[(.*)(,.*)*\]$/),
          'not_in?': type('string').and(/^\[(.*)(,.*)*\]$/),
        }),
      ),
      'customer_id?': type('unknown').pipe(
        (data) => {
          if (typeof data !== 'object' || data === null || Array.isArray(data)) return data
          const out = Object.entries(data).reduce<{ [k: string]: unknown }>((acc, [key, value]) => {
            const name = /^[^[\]]+\[([^\]]+)\]$/u.exec(key)?.[1]
            return name === undefined ? acc : { ...acc, [name]: value }
          }, {})
          return Object.keys(out).length > 0 ? out : data
        },
        type({
          'is?': type('string').narrow(
            (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
          ),
          'is_not?': type('string').narrow(
            (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
          ),
          'starts_with?': type('string').narrow(
            (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
          ),
          'is_present?': "'true' | 'false'",
          'in?': type('string').and(/^\[(.*)(,.*)*\]$/),
          'not_in?': type('string').and(/^\[(.*)(,.*)*\]$/),
        }),
      ),
    }),
  )
  .output(
    type({
      list: type(
        type({
          unbilled_charge: UnbilledChargeSchema.describe(
            'Resource object representing unbilled_charge',
          ),
        }),
      ).array(),
      'next_offset?': type('string')
        .narrow((data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters'))
        .describe(
          'This attribute is returned only if more resources are present. To fetch the next set of resources use this value for the input parameter `offset`.\n',
        ),
    }),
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
    type({
      unbilled_charges: type(
        UnbilledChargeSchema.describe('Resource object representing unbilled_charge'),
      )
        .array()
        .describe('Resource object representing unbilled_charge\n'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
