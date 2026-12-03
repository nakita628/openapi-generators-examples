import { os } from '@orpc/server'
import { type } from 'arktype'
import { AvailablePhoneNumberSchema, AvailablePhoneNumbersMetadataSchema } from '../components'

export const getAvailablePhoneNumbers = os
  .route({
    method: 'GET',
    path: '/available_phone_numbers',
    tags: ['Number Search'],
    summary: 'List available phone numbers',
    successDescription: 'Successful response with a list of available phone numbers.',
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
      'filter[number_type]?': type("'toll-free' | 'national' | 'mobile' | 'local'"),
      'filter[features]?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type("'sms' | 'mms' | 'voice' | 'fax' | 'emergency'").array(),
      ),
      'filter[limit]?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'filter[best_effort]?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'filter[quickship]?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'filter[reservable]?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'filter[exclude_held_numbers]?': type(
        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
      ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
    }),
  )
  .output(
    type({
      'data?': type(AvailablePhoneNumberSchema).array(),
      'meta?': AvailablePhoneNumbersMetadataSchema,
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
