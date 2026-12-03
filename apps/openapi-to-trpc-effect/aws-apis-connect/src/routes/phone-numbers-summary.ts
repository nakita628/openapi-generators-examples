import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  ListPhoneNumbersResponseSchema,
  PhoneNumberCountryCodeSchema,
  PhoneNumberTypeSchema,
} from '../components'

const t = initTRPC.create()

export const phoneNumbersSummaryRouter = t.router({
  getPhoneNumbersSummaryInstanceId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          InstanceId: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 100, {
              expected: 'a string of at most 100 characters',
            }),
          ),
          phoneNumberTypes: Schema.optionalKey(
            Schema.Array(PhoneNumberTypeSchema).check(Schema.isMaxLength(2)),
          ),
          phoneNumberCountryCodes: Schema.optionalKey(
            Schema.Array(PhoneNumberCountryCodeSchema).check(Schema.isMaxLength(10)),
          ),
          nextToken: Schema.optionalKey(Schema.String),
          maxResults: Schema.optionalKey(
            Schema.Number.check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(1000),
            ),
          ),
          MaxResults: Schema.optionalKey(Schema.String),
          NextToken: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ListPhoneNumbersResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
