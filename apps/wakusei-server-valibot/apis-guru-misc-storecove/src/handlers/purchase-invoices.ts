import { os } from '@orpc/server'
import * as v from 'valibot'
import { PurchaseInvoiceSchema, PurchaseInvoiceUblSchema } from '../components'

export const getPurchaseInvoicesGuid = os
  .route({
    method: 'GET',
    path: '/purchase_invoices/{guid}',
    tags: ['PurchaseInvoices'],
    summary: 'Get Purchase invoice data as JSON',
    description: 'Get a specific PurchaseInvoice, in JSON format.',
    successDescription: 'Success',
  })
  .input(
    v.object({
      guid: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      pmv: v.optional(v.optional(v.string(), '1.0')),
    }),
  )
  .output(PurchaseInvoiceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getPurchaseInvoicesGuidPackaging = os
  .route({
    method: 'GET',
    path: '/purchase_invoices/{guid}/{packaging}',
    tags: ['PurchaseInvoices'],
    summary: 'Get Purchase invoice data in a selectable format',
    description: 'Get a specific PurchaseInvoice.',
    successDescription: 'Success',
  })
  .input(
    v.object({
      guid: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      packaging: v.optional(v.picklist(['json', 'ubl', 'original']), 'json'),
      pmv: v.optional(v.optional(v.string(), '1.0')),
    }),
  )
  .output(PurchaseInvoiceUblSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getPurchaseInvoicesGuidPackagingPackageVersion = os
  .route({
    method: 'GET',
    path: '/purchase_invoices/{guid}/{packaging}/{package_version}',
    tags: ['PurchaseInvoices'],
    summary:
      'Get Purchase invoice data as JSON with a Base64-encoded UBL string in the specified version',
    description: 'Get a specific PurchaseInvoice in UBL format',
    successDescription: 'Success',
  })
  .input(
    v.object({
      guid: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      packaging: v.optional(v.literal('ubl'), 'ubl'),
      package_version: v.optional(
        v.picklist(['si11', 'si12', 'si20', 'aunz', 'sg', 'jp', 'en16931', 'original']),
        'si11',
      ),
    }),
  )
  .output(PurchaseInvoiceUblSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
