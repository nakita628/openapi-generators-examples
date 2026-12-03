import { os } from '@orpc/server'
import * as z from 'zod'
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
    z.object({
      'area-code': z.string().exactOptional(),
      city: z.string().exactOptional(),
      country: z
        .string()
        .regex(/[A-Z]{2}/)
        .exactOptional(),
      state: z.string().exactOptional(),
      'toll-free-prefix': z
        .string()
        .regex(/^8(00|33|44|55|66|77|88)$/)
        .length(3)
        .exactOptional(),
      'phone-number-type': z.enum(['Local', 'TollFree']).exactOptional(),
      'max-results': z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(500),
        )
        .exactOptional(),
      'next-token': z.string().exactOptional(),
      MaxResults: z.string().exactOptional(),
      NextToken: z.string().exactOptional(),
      type: z.literal('phone-numbers'),
    }),
  )
  .output(SearchAvailablePhoneNumbersResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
