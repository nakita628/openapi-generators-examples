import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { SearchAvailablePhoneNumbersResponseSchema } from '../components'

const t = initTRPC.create()

export const searchTypePhoneNumbersRouter = t.router({
  getSearchTypePhoneNumbers: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'area-code': Schema.optionalKey(Schema.String),
          city: Schema.optionalKey(Schema.String),
          country: Schema.optionalKey(Schema.String.check(Schema.isPattern(/[A-Z]{2}/))),
          state: Schema.optionalKey(Schema.String),
          'toll-free-prefix': Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^8(00|33|44|55|66|77|88)$/),
              Schema.makeFilter((input) => [...input].length === 3, {
                expected: 'a string of 3 characters',
              }),
            ),
          ),
          'phone-number-type': Schema.optionalKey(Schema.Literals(['Local', 'TollFree'])),
          'max-results': Schema.optionalKey(
            Schema.Number.check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(500),
            ),
          ),
          'next-token': Schema.optionalKey(Schema.String),
          MaxResults: Schema.optionalKey(Schema.String),
          NextToken: Schema.optionalKey(Schema.String),
          type: Schema.Literal('phone-numbers'),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(SearchAvailablePhoneNumbersResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
