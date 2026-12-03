import { os } from '@orpc/server'
import * as z from 'zod'

export const putCustomerUpdateJson = os
  .route({
    method: 'PUT',
    path: '/customer.update.json',
    tags: ['customer'],
    description: 'Update information of customer in store.',
    successDescription: 'successful operation',
  })
  .input(
    z.object({
      id: z.string(),
      group_id: z.string().exactOptional(),
      group_ids: z.string().exactOptional(),
      first_name: z.string().exactOptional(),
      last_name: z.string().exactOptional(),
      news_letter_subscription: z.stringbool().exactOptional(),
      tags: z.string().exactOptional(),
      'address_book_id_{x}': z.string().exactOptional(),
      'address_book_first_name_{x}': z.string().exactOptional(),
      'address_book_last_name_{x}': z.string().exactOptional(),
      'address_book_company_{x}': z.string().exactOptional(),
      'address_book_phone_{x}': z.string().exactOptional(),
      'address_book_address1_{x}': z.string().exactOptional(),
      'address_book_address2_{x}': z.string().exactOptional(),
      'address_book_city_{x}': z.string().exactOptional(),
      'address_book_country_{x}': z.string().exactOptional(),
      'address_book_state_{x}': z.string().exactOptional(),
      'address_book_postcode_{x}': z.string().exactOptional(),
    }),
  )
  .output(
    z.object({
      result: z.object({ updated: z.string().exactOptional() }).exactOptional(),
      return_code: z.int().exactOptional(),
      return_message: z.string().exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
