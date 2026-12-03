import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import {
  CreatePhoneNumberOrderResponseSchema,
  E164PhoneNumberSchema,
  GetPhoneNumberOrderResponseSchema,
  ListPhoneNumberOrdersResponseSchema,
} from '../components'

const t = initTRPC.create()

export const phoneNumberOrdersRouter = t.router({
  getPhoneNumberOrders: t.procedure
    .input(
      v.partial(
        v.object({
          'next-token': v.string(),
          'max-results': v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(99)),
          MaxResults: v.string(),
          NextToken: v.string(),
        }),
      ),
    )
    .output(ListPhoneNumberOrdersResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPhoneNumberOrders: t.procedure
    .input(
      v.object({
        ProductType: v.pipe(
          v.picklist(['BusinessCalling', 'VoiceConnector', 'SipMediaApplicationDialIn']),
          v.description('The phone number product type.'),
        ),
        E164PhoneNumbers: v.pipe(
          v.array(E164PhoneNumberSchema),
          v.description('List of phone numbers, in E.164 format.'),
        ),
      }),
    )
    .output(CreatePhoneNumberOrderResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPhoneNumberOrdersPhoneNumberOrderId: t.procedure
    .input(
      v.object({
        phoneNumberOrderId: v.pipe(
          v.string(),
          v.regex(/[a-fA-F0-9]{8}(?:-[a-fA-F0-9]{4}){3}-[a-fA-F0-9]{12}/),
        ),
      }),
    )
    .output(GetPhoneNumberOrderResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
