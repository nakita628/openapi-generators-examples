import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      'area-code': v.optional(v.string()),
      city: v.optional(v.string()),
      country: v.optional(v.pipe(v.string(), v.regex(/[A-Z]{2}/))),
      state: v.optional(v.string()),
      'toll-free-prefix': v.optional(
        v.pipe(v.string(), v.regex(/^8(00|33|44|55|66|77|88)$/), v.codePoints(3)),
      ),
      'phone-number-type': v.optional(v.picklist(['Local', 'TollFree'])),
      'max-results': v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1, maximum: 500 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(1),
          v.maxValue(500),
        ),
      ),
      'next-token': v.optional(v.string()),
      MaxResults: v.optional(v.string()),
      NextToken: v.optional(v.string()),
      type: v.literal('phone-numbers'),
    }),
  )
  .output(SearchAvailablePhoneNumbersResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
