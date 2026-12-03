import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import {
  GetPhoneNumberResponseSchema,
  ListPhoneNumbersResponseSchema,
  RestorePhoneNumberResponseSchema,
  UpdatePhoneNumberResponseSchema,
} from '../components'

const t = initTRPC.create()

export const phoneNumbersRouter = t.router({
  getPhoneNumbersPhoneNumberId: t.procedure
    .input(v.object({ phoneNumberId: v.string() }))
    .output(GetPhoneNumberResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPhoneNumbersPhoneNumberId: t.procedure
    .input(
      v.object({
        phoneNumberId: v.string(),
        ProductType: v.optional(
          v.pipe(
            v.picklist(['BusinessCalling', 'VoiceConnector', 'SipMediaApplicationDialIn']),
            v.description('The product type.'),
          ),
        ),
        CallingName: v.optional(
          v.pipe(
            v.pipe(v.string(), v.regex(/^$|^[a-zA-Z0-9 ]{2,15}$/)),
            v.description('The outbound calling name associated with the phone number.'),
          ),
        ),
      }),
    )
    .output(UpdatePhoneNumberResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deletePhoneNumbersPhoneNumberId: t.procedure
    .input(v.object({ phoneNumberId: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPhoneNumbers: t.procedure
    .input(
      v.partial(
        v.object({
          status: v.picklist([
            'AcquireInProgress',
            'AcquireFailed',
            'Unassigned',
            'Assigned',
            'ReleaseInProgress',
            'DeleteInProgress',
            'ReleaseFailed',
            'DeleteFailed',
          ]),
          'product-type': v.picklist([
            'BusinessCalling',
            'VoiceConnector',
            'SipMediaApplicationDialIn',
          ]),
          'filter-name': v.picklist([
            'AccountId',
            'UserId',
            'VoiceConnectorId',
            'VoiceConnectorGroupId',
            'SipRuleId',
          ]),
          'filter-value': v.string(),
          'max-results': v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(99)),
          'next-token': v.string(),
          MaxResults: v.string(),
          NextToken: v.string(),
        }),
      ),
    )
    .output(ListPhoneNumbersResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPhoneNumbersPhoneNumberIdOperationRestore: t.procedure
    .input(
      v.object({
        phoneNumberId: v.pipe(v.string(), v.regex(/.*\S.*/)),
        operation: v.literal('restore'),
      }),
    )
    .output(RestorePhoneNumberResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
