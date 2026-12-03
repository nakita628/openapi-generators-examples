import { os } from '@orpc/server'
import * as z from 'zod'
import { AccountLineItemEntitySchema } from '../components'

export const getInvoices = os
  .route({
    method: 'GET',
    path: '/invoices',
    tags: ['invoices'],
    summary: 'List Invoices',
    description: 'List Invoices',
    successDescription: 'A list of Invoices objects.',
  })
  .input(
    z.object({
      cursor: z.string().exactOptional(),
      per_page: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .exactOptional(),
    }),
  )
  .output(z.array(AccountLineItemEntitySchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getInvoicesId = os
  .route({
    method: 'GET',
    path: '/invoices/{id}',
    tags: ['invoices'],
    summary: 'Show Invoice',
    description: 'Show Invoice',
    successDescription: 'The Invoices object.',
  })
  .input(
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      ),
    }),
  )
  .output(AccountLineItemEntitySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
