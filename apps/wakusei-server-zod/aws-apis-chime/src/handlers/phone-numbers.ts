import { os } from '@orpc/server'
import * as z from 'zod'
import {
  GetPhoneNumberResponseSchema,
  ListPhoneNumbersResponseSchema,
  RestorePhoneNumberResponseSchema,
  UpdatePhoneNumberResponseSchema,
} from '../components'

export const getPhoneNumbersPhoneNumberId = os
  .route({
    method: 'GET',
    path: '/phone-numbers/{phoneNumberId}',
    description:
      'Retrieves details for the specified phone number ID, such as associations, capabilities, and product type.',
    successDescription: 'Success',
  })
  .input(z.object({ phoneNumberId: z.string() }))
  .output(GetPhoneNumberResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postPhoneNumbersPhoneNumberId = os
  .route({
    method: 'POST',
    path: '/phone-numbers/{phoneNumberId}',
    description:
      '<p>Updates phone number details, such as product type or calling name, for the specified phone number ID. You can update one phone number detail at a time. For example, you can update either the product type or the calling name in one action.</p> <p>For toll-free numbers, you cannot use the Amazon Chime Business Calling product type. For numbers outside the U.S., you must use the Amazon Chime SIP Media Application Dial-In product type.</p> <p>Updates to outbound calling names can take 72 hours to complete. Pending updates to outbound calling names must be complete before you can request another update.</p>',
    successDescription: 'Success',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deletePhoneNumbersPhoneNumberId = os
  .route({
    method: 'DELETE',
    path: '/phone-numbers/{phoneNumberId}',
    description:
      '<p>Moves the specified phone number into the <b>Deletion queue</b>. A phone number must be disassociated from any users or Amazon Chime Voice Connectors before it can be deleted.</p> <p>Deleted phone numbers remain in the <b>Deletion queue</b> for 7 days before they are deleted permanently.</p>',
    successStatus: 204,
    successDescription: 'Success',
  })
  .input(z.object({ phoneNumberId: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getPhoneNumbers = os
  .route({
    method: 'GET',
    path: '/phone-numbers',
    description:
      'Lists the phone numbers for the specified Amazon Chime account, Amazon Chime user, Amazon Chime Voice Connector, or Amazon Chime Voice Connector group.',
    successDescription: 'Success',
  })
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
      'max-results': z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(99),
        )
        .exactOptional(),
      'next-token': z.string().exactOptional(),
      MaxResults: z.string().exactOptional(),
      NextToken: z.string().exactOptional(),
    }),
  )
  .output(ListPhoneNumbersResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postPhoneNumbersPhoneNumberIdOperationRestore = os
  .route({
    method: 'POST',
    path: '/phone-numbers/{phoneNumberId}#operation=restore',
    description:
      'Moves a phone number from the <b>Deletion queue</b> back into the phone number <b>Inventory</b>.',
    successDescription: 'Success',
  })
  .input(z.object({ phoneNumberId: z.string().regex(/.*\S.*/), operation: z.literal('restore') }))
  .output(RestorePhoneNumberResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
