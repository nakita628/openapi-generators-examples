import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'next-token': Schema.optionalKey(Schema.String),
          'max-results': Schema.optionalKey(
            Schema.Number.check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(99),
            ),
          ),
          MaxResults: Schema.optionalKey(Schema.String),
          NextToken: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ListPhoneNumberOrdersResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPhoneNumberOrders: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ProductType: Schema.Literals([
            'BusinessCalling',
            'VoiceConnector',
            'SipMediaApplicationDialIn',
          ]).annotate({ description: 'The phone number product type.' }),
          E164PhoneNumbers: Schema.Array(E164PhoneNumberSchema).annotate({
            description: 'List of phone numbers, in E.164 format.',
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CreatePhoneNumberOrderResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPhoneNumberOrdersPhoneNumberOrderId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          phoneNumberOrderId: Schema.String.check(
            Schema.isPattern(/[a-fA-F0-9]{8}(?:-[a-fA-F0-9]{4}){3}-[a-fA-F0-9]{12}/),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(GetPhoneNumberOrderResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
