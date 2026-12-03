import { os } from '@orpc/server'
import { type } from 'arktype'

export const putCustomerUpdateJson = os
  .route({
    method: 'PUT',
    path: '/customer.update.json',
    tags: ['customer'],
    description: 'Update information of customer in store.',
    successDescription: 'successful operation',
  })
  .input(
    type({
      id: type('string'),
      'group_id?': type('string'),
      'group_ids?': type('string'),
      'first_name?': type('string'),
      'last_name?': type('string'),
      'news_letter_subscription?': type(
        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
      ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
      'tags?': type('string'),
      'address_book_id_{x}?': type('string'),
      'address_book_first_name_{x}?': type('string'),
      'address_book_last_name_{x}?': type('string'),
      'address_book_company_{x}?': type('string'),
      'address_book_phone_{x}?': type('string'),
      'address_book_address1_{x}?': type('string'),
      'address_book_address2_{x}?': type('string'),
      'address_book_city_{x}?': type('string'),
      'address_book_country_{x}?': type('string'),
      'address_book_state_{x}?': type('string'),
      'address_book_postcode_{x}?': type('string'),
    }),
  )
  .output(
    type({
      'result?': type({ 'updated?': 'string' }),
      'return_code?': 'number.integer',
      'return_message?': 'string',
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
