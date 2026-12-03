import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  GetPhoneNumberResponseSchema,
  ListPhoneNumbersResponseSchema,
  RestorePhoneNumberResponseSchema,
  UpdatePhoneNumberResponseSchema,
} from '../components'

const t = initTRPC.create()

export const phoneNumbersRouter = t.router({
  getPhoneNumbersPhoneNumberId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ phoneNumberId: Schema.String })))
    .output(Schema.toStandardSchemaV1(GetPhoneNumberResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPhoneNumbersPhoneNumberId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          phoneNumberId: Schema.String,
          ProductType: Schema.optionalKey(
            Schema.Literals([
              'BusinessCalling',
              'VoiceConnector',
              'SipMediaApplicationDialIn',
            ]).annotate({ description: 'The product type.' }),
          ),
          CallingName: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^$|^[a-zA-Z0-9 ]{2,15}$/)).annotate({
              description: 'The outbound calling name associated with the phone number.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(UpdatePhoneNumberResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deletePhoneNumbersPhoneNumberId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ phoneNumberId: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPhoneNumbers: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          status: Schema.optionalKey(
            Schema.Literals([
              'AcquireInProgress',
              'AcquireFailed',
              'Unassigned',
              'Assigned',
              'ReleaseInProgress',
              'DeleteInProgress',
              'ReleaseFailed',
              'DeleteFailed',
            ]),
          ),
          'product-type': Schema.optionalKey(
            Schema.Literals(['BusinessCalling', 'VoiceConnector', 'SipMediaApplicationDialIn']),
          ),
          'filter-name': Schema.optionalKey(
            Schema.Literals([
              'AccountId',
              'UserId',
              'VoiceConnectorId',
              'VoiceConnectorGroupId',
              'SipRuleId',
            ]),
          ),
          'filter-value': Schema.optionalKey(Schema.String),
          'max-results': Schema.optionalKey(
            Schema.Number.check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(99),
            ),
          ),
          'next-token': Schema.optionalKey(Schema.String),
          MaxResults: Schema.optionalKey(Schema.String),
          NextToken: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ListPhoneNumbersResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPhoneNumbersPhoneNumberIdOperationRestore: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          phoneNumberId: Schema.String.check(Schema.isPattern(/.*\S.*/)),
          operation: Schema.Literal('restore'),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(RestorePhoneNumberResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
