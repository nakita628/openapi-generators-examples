import { os } from '@orpc/server'
import * as v from 'valibot'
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
  .input(v.object({ phoneNumberId: v.string() }))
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
  .input(v.object({ phoneNumberId: v.string() }))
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
    v.object({
      status: v.optional(
        v.picklist([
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
      'product-type': v.optional(
        v.picklist(['BusinessCalling', 'VoiceConnector', 'SipMediaApplicationDialIn']),
      ),
      'filter-name': v.optional(
        v.picklist([
          'AccountId',
          'UserId',
          'VoiceConnectorId',
          'VoiceConnectorGroupId',
          'SipRuleId',
        ]),
      ),
      'filter-value': v.optional(v.string()),
      'max-results': v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1, maximum: 99 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(1),
          v.maxValue(99),
        ),
      ),
      'next-token': v.optional(v.string()),
      MaxResults: v.optional(v.string()),
      NextToken: v.optional(v.string()),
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
  .input(
    v.object({
      phoneNumberId: v.pipe(v.string(), v.regex(/.*\S.*/)),
      operation: v.literal('restore'),
    }),
  )
  .output(RestorePhoneNumberResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
