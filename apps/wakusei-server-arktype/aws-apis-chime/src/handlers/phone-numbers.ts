import { os } from '@orpc/server'
import { type } from 'arktype'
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
  .input(type({ phoneNumberId: type('string') }))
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
    type({
      phoneNumberId: type('string'),
      'ProductType?': type(
        "'BusinessCalling' | 'VoiceConnector' | 'SipMediaApplicationDialIn'",
      ).describe('The product type.'),
      'CallingName?': type('string')
        .and(/^$|^[a-zA-Z0-9 ]{2,15}$/)
        .describe('The outbound calling name associated with the phone number.'),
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
  .input(type({ phoneNumberId: type('string') }))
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
    type({
      'status?': type(
        "'AcquireInProgress' | 'AcquireFailed' | 'Unassigned' | 'Assigned' | 'ReleaseInProgress' | 'DeleteInProgress' | 'ReleaseFailed' | 'DeleteFailed'",
      ),
      'product-type?': type("'BusinessCalling' | 'VoiceConnector' | 'SipMediaApplicationDialIn'"),
      'filter-name?': type(
        "'AccountId' | 'UserId' | 'VoiceConnectorId' | 'VoiceConnectorGroupId' | 'SipRuleId'",
      ),
      'filter-value?': type('string'),
      'max-results?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 99'),
      'next-token?': type('string'),
      'MaxResults?': type('string'),
      'NextToken?': type('string'),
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
  .input(type({ phoneNumberId: type('string').and(/.*\S.*/), operation: type("'restore'") }))
  .output(RestorePhoneNumberResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
