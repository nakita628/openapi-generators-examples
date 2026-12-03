import { os } from '@orpc/server'
import { type } from 'arktype'

export const putOrderUpdateJson = os
  .route({
    method: 'PUT',
    path: '/order.update.json',
    tags: ['order'],
    description: 'Update existing order.',
    successDescription: 'successful operation',
  })
  .input(
    type({
      order_id: type('string'),
      'store_id?': type('string'),
      'order_status?': type('string'),
      'comment?': type('string'),
      'admin_comment?': type('string'),
      'admin_private_comment?': type('string'),
      'date_modified?': type('string'),
      'date_finished?': type('string'),
      'financial_status?': type('string'),
      'fulfillment_status?': type('string'),
      'order_payment_method?': type('string'),
      'send_notifications?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    }),
  )
  .output(
    type({
      'result?': type({ 'updated_items?': 'number.integer' }),
      'return_code?': 'number.integer',
      'return_message?': 'string',
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
