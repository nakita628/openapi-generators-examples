import { os } from '@orpc/server'
import { type } from 'arktype'
import { AvailablePhoneNumberBlockSchema, AvailablePhoneNumbersMetadataSchema } from '../components'

export const getAvailablePhoneNumberBlocks = os
  .route({
    method: 'GET',
    path: '/available_phone_number_blocks',
    tags: ['Number Search'],
    summary: 'List available phone number blocks',
    successDescription: 'Successful response with a list of available phone numbers blocks.',
  })
  .input(
    type({
      'filter[phone_number][starts_with]?': type('string'),
      'filter[phone_number][ends_with]?': type('string'),
      'filter[phone_number][contains]?': type('string'),
      'filter[locality]?': type('string'),
      'filter[administrative_area]?': type('string'),
      'filter[country_code]?': type('string'),
      'filter[national_destination_code]?': type('string'),
      'filter[rate_center]?': type('string'),
      'filter[number_type]?': type("'toll-free'"),
      'filter[features]?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type("'sms' | 'mms' | 'voice' | 'fax' | 'emergency'").array(),
      ),
      'filter[minimum_block_size]?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'filter[limit]?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    }),
  )
  .output(
    type({
      'data?': type(AvailablePhoneNumberBlockSchema).array(),
      'meta?': AvailablePhoneNumbersMetadataSchema,
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
