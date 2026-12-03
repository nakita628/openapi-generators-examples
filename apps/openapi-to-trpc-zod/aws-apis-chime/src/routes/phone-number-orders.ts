import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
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
      z.object({
        'next-token': z.string().exactOptional(),
        'max-results': z.int().min(1).max(99).exactOptional(),
        MaxResults: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
      }),
    )
    .output(ListPhoneNumberOrdersResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPhoneNumberOrders: t.procedure
    .input(
      z.object({
        ProductType: z
          .enum(['BusinessCalling', 'VoiceConnector', 'SipMediaApplicationDialIn'])
          .meta({ description: 'The phone number product type.' }),
        E164PhoneNumbers: z
          .array(E164PhoneNumberSchema)
          .meta({ description: 'List of phone numbers, in E.164 format.' }),
      }),
    )
    .output(CreatePhoneNumberOrderResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPhoneNumberOrdersPhoneNumberOrderId: t.procedure
    .input(
      z.object({
        phoneNumberOrderId: z
          .string()
          .regex(/[a-fA-F0-9]{8}(?:-[a-fA-F0-9]{4}){3}-[a-fA-F0-9]{12}/),
      }),
    )
    .output(GetPhoneNumberOrderResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
