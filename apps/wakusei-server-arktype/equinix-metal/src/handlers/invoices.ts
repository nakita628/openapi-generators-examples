import { os } from '@orpc/server'
import { type } from 'arktype'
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
  .input(type({ id: type('string.uuid') }))
  .output(InvoiceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
