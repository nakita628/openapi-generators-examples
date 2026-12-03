import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { SearchAvailablePhoneNumbersResponseSchema } from '../components'

const t = initTRPC.create()

export const searchTypePhoneNumbersRouter = t.router({
  getSearchTypePhoneNumbers: t.procedure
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
        'max-results': v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(500))),
        'next-token': v.optional(v.string()),
        MaxResults: v.optional(v.string()),
        NextToken: v.optional(v.string()),
        type: v.literal('phone-numbers'),
      }),
    )
    .output(SearchAvailablePhoneNumbersResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
