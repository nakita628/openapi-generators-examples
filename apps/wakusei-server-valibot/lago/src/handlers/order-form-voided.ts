import { os } from '@orpc/server'
import * as v from 'valibot'
import { OrderFormObjectSchema } from '../components'

export const postOrderFormVoided = os
  .route({
    method: 'POST',
    path: '/order_form_voided',
    summary: 'An order form has been voided',
    description:
      'An order form has been voided before being signed. It cascades to the quote version the order form was generated from, so a `quote.voided` event with the `cascade_of_voided` reason follows.\nThis is a premium feature.',
    successDescription: 'Return a 200 status to indicate that the data was received successfully',
  })
  .input(
    v.object({
      webhook_type: v.literal('order_form.voided'),
      object_type: v.literal('order_form'),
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
      order_form: OrderFormObjectSchema,
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
