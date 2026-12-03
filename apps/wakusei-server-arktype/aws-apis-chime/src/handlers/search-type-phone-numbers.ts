import { os } from '@orpc/server'
import { type } from 'arktype'
import { SearchAvailablePhoneNumbersResponseSchema } from '../components'

export const getSearchTypePhoneNumbers = os
  .route({
    method: 'GET',
    path: '/search#type=phone-numbers',
    description:
      'Searches for phone numbers that can be ordered. For US numbers, provide at least one of the following search filters: <code>AreaCode</code>, <code>City</code>, <code>State</code>, or <code>TollFreePrefix</code>. If you provide <code>City</code>, you must also provide <code>State</code>. Numbers outside the US only support the <code>PhoneNumberType</code> filter, which you must use.',
    successDescription: 'Success',
  })
  .input(
    type({
      'area-code?': type('string'),
      'city?': type('string'),
      'country?': type('string').and(/[A-Z]{2}/),
      'state?': type('string'),
      'toll-free-prefix?': type('string')
        .and(/^8(00|33|44|55|66|77|88)$/)
        .narrow((data, ctx) => [...data].length === 3 || ctx.mustBe('exactly 3 characters')),
      'phone-number-type?': type("'Local' | 'TollFree'"),
      'max-results?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 500'),
      'next-token?': type('string'),
      'MaxResults?': type('string'),
      'NextToken?': type('string'),
      type: type("'phone-numbers'"),
    }),
  )
  .output(SearchAvailablePhoneNumbersResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
