import { os } from '@orpc/server'
import * as v from 'valibot'

export const putCustomerUpdateJson = os
  .route({
    method: 'PUT',
    path: '/customer.update.json',
    tags: ['customer'],
    description: 'Update information of customer in store.',
    successDescription: 'successful operation',
  })
  .input(
    v.object({
      id: v.string(),
      group_id: v.optional(v.string()),
      group_ids: v.optional(v.string()),
      first_name: v.optional(v.string()),
      last_name: v.optional(v.string()),
      news_letter_subscription: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      tags: v.optional(v.string()),
      'address_book_id_{x}': v.optional(v.string()),
      'address_book_first_name_{x}': v.optional(v.string()),
      'address_book_last_name_{x}': v.optional(v.string()),
      'address_book_company_{x}': v.optional(v.string()),
      'address_book_phone_{x}': v.optional(v.string()),
      'address_book_address1_{x}': v.optional(v.string()),
      'address_book_address2_{x}': v.optional(v.string()),
      'address_book_city_{x}': v.optional(v.string()),
      'address_book_country_{x}': v.optional(v.string()),
      'address_book_state_{x}': v.optional(v.string()),
      'address_book_postcode_{x}': v.optional(v.string()),
    }),
  )
  .output(
    v.partial(
      v.object({
        result: v.partial(v.object({ updated: v.string() })),
        return_code: v.pipe(v.number(), v.integer()),
        return_message: v.string(),
      }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
