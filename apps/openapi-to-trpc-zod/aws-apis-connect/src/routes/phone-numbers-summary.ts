import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  ListPhoneNumbersResponseSchema,
  PhoneNumberCountryCodeSchema,
  PhoneNumberTypeSchema,
} from '../components'

const t = initTRPC.create()

export const phoneNumbersSummaryRouter = t.router({
  getPhoneNumbersSummaryInstanceId: t.procedure
    .input(
      z.object({
        InstanceId: z.string().min(1).max(100),
        phoneNumberTypes: z.array(PhoneNumberTypeSchema).max(2).exactOptional(),
        phoneNumberCountryCodes: z.array(PhoneNumberCountryCodeSchema).max(10).exactOptional(),
        nextToken: z.string().exactOptional(),
        maxResults: z.int().min(1).max(1000).exactOptional(),
        MaxResults: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
      }),
    )
    .output(ListPhoneNumbersResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
