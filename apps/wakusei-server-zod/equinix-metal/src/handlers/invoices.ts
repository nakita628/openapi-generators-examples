import { os } from '@orpc/server'
import * as z from 'zod'
import { InvoiceSchema } from '../components'

export const getInvoicesId = os
  .route({
    method: 'GET',
    path: '/invoices/{id}',
    tags: ['Invoices'],
    summary: 'Retrieve an invoice',
    description: 'Returns the invoice identified by the provided id',
    successDescription: 'ok',
  })
  .input(z.object({ id: z.uuid() }))
  .output(InvoiceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
