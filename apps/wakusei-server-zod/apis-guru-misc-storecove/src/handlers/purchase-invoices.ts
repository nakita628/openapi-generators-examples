import { os } from '@orpc/server'
import * as z from 'zod'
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
  .input(z.object({ guid: z.uuid(), pmv: z.string().default('1.0').exactOptional() }))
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
    z.object({
      guid: z.uuid(),
      packaging: z.enum(['json', 'ubl', 'original']).default('json'),
      pmv: z.string().default('1.0').exactOptional(),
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
    z.object({
      guid: z.uuid(),
      packaging: z.literal('ubl').default('ubl'),
      package_version: z
        .enum(['si11', 'si12', 'si20', 'aunz', 'sg', 'jp', 'en16931', 'original'])
        .default('si11'),
    }),
  )
  .output(PurchaseInvoiceUblSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
