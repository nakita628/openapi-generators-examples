import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import {
  ListPhoneNumbersResponseSchema,
  PhoneNumberCountryCodeSchema,
  PhoneNumberTypeSchema,
} from '../components'

const t = initTRPC.create()

export const phoneNumbersSummaryRouter = t.router({
  getPhoneNumbersSummaryInstanceId: t.procedure
    .input(
      v.object({
        InstanceId: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(100)),
        phoneNumberTypes: v.optional(v.pipe(v.array(PhoneNumberTypeSchema), v.maxLength(2))),
        phoneNumberCountryCodes: v.optional(
          v.pipe(v.array(PhoneNumberCountryCodeSchema), v.maxLength(10)),
        ),
        nextToken: v.optional(v.string()),
        maxResults: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(1000))),
        MaxResults: v.optional(v.string()),
        NextToken: v.optional(v.string()),
      }),
    )
    .output(ListPhoneNumbersResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
