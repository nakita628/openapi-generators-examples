import { os } from '@orpc/server'
import * as v from 'valibot'
import { InvoiceObjectExtendedSchema } from '../components'

export const postInvoiceReadyToFinalize = os
  .route({
    method: 'POST',
    path: '/invoice_ready_to_finalize',
    summary: 'A draft invoice is ready to be finalized',
    description:
      'A draft invoice is ready to be finalized (taxes are resolved). Sent when the draft invoice is created if no tax provider call is pending, or once the tax provider has returned taxes for the draft invoice.',
    successDescription: 'Return a 200 status to indicate that the data was received successfully',
  })
  .input(
    v.object({
      webhook_type: v.literal('invoice.ready_to_finalize'),
      object_type: v.literal('invoice'),
      organization_id: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.description('Unique identifier of the organization, created by Lago.'),
        v.metadata({ examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'] }),
      ),
      invoice: InvoiceObjectExtendedSchema,
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
