import { os } from '@orpc/server'
import * as z from 'zod'

export const putOrderUpdateJson = os
  .route({
    method: 'PUT',
    path: '/order.update.json',
    tags: ['order'],
    description: 'Update existing order.',
    successDescription: 'successful operation',
  })
  .input(
    z.object({
      order_id: z.string(),
      store_id: z.string().exactOptional(),
      order_status: z.string().exactOptional(),
      comment: z.string().exactOptional(),
      admin_comment: z.string().exactOptional(),
      admin_private_comment: z.string().exactOptional(),
      date_modified: z.string().exactOptional(),
      date_finished: z.string().exactOptional(),
      financial_status: z.string().exactOptional(),
      fulfillment_status: z.string().exactOptional(),
      order_payment_method: z.string().exactOptional(),
      send_notifications: z.stringbool().default(false).exactOptional(),
    }),
  )
  .output(
    z.object({
      result: z.object({ updated_items: z.int().exactOptional() }).exactOptional(),
      return_code: z.int().exactOptional(),
      return_message: z.string().exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
