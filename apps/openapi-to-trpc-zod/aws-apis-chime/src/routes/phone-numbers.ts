import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  GetPhoneNumberResponseSchema,
  ListPhoneNumbersResponseSchema,
  RestorePhoneNumberResponseSchema,
  UpdatePhoneNumberResponseSchema,
} from '../components'

const t = initTRPC.create()

export const phoneNumbersRouter = t.router({
  getPhoneNumbersPhoneNumberId: t.procedure
    .input(z.object({ phoneNumberId: z.string() }))
    .output(GetPhoneNumberResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPhoneNumbersPhoneNumberId: t.procedure
    .input(
      z.object({
        phoneNumberId: z.string(),
        ProductType: z
          .enum(['BusinessCalling', 'VoiceConnector', 'SipMediaApplicationDialIn'])
          .meta({ description: 'The product type.' })
          .exactOptional(),
        CallingName: z
          .string()
          .regex(/^$|^[a-zA-Z0-9 ]{2,15}$/)
          .meta({ description: 'The outbound calling name associated with the phone number.' })
          .exactOptional(),
      }),
    )
    .output(UpdatePhoneNumberResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deletePhoneNumbersPhoneNumberId: t.procedure
    .input(z.object({ phoneNumberId: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPhoneNumbers: t.procedure
    .input(
      z.object({
        status: z
          .enum([
            'AcquireInProgress',
            'AcquireFailed',
            'Unassigned',
            'Assigned',
            'ReleaseInProgress',
            'DeleteInProgress',
            'ReleaseFailed',
            'DeleteFailed',
          ])
          .exactOptional(),
        'product-type': z
          .enum(['BusinessCalling', 'VoiceConnector', 'SipMediaApplicationDialIn'])
          .exactOptional(),
        'filter-name': z
          .enum(['AccountId', 'UserId', 'VoiceConnectorId', 'VoiceConnectorGroupId', 'SipRuleId'])
          .exactOptional(),
        'filter-value': z.string().exactOptional(),
        'max-results': z.int().min(1).max(99).exactOptional(),
        'next-token': z.string().exactOptional(),
        MaxResults: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
      }),
    )
    .output(ListPhoneNumbersResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPhoneNumbersPhoneNumberIdOperationRestore: t.procedure
    .input(z.object({ phoneNumberId: z.string().regex(/.*\S.*/), operation: z.literal('restore') }))
    .output(RestorePhoneNumberResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
