import { os } from '@orpc/server'
import { type } from 'arktype'
import {
  CreatePhoneNumberOrderResponseSchema,
  E164PhoneNumberSchema,
  GetPhoneNumberOrderResponseSchema,
  ListPhoneNumberOrdersResponseSchema,
} from '../components'

export const getPhoneNumberOrders = os
  .route({
    method: 'GET',
    path: '/phone-number-orders',
    description: "Lists the phone number orders for the administrator's Amazon Chime account.",
    successDescription: 'Success',
  })
  .input(
    type({
      'next-token?': type('string'),
      'max-results?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 99'),
      'MaxResults?': type('string'),
      'NextToken?': type('string'),
    }),
  )
  .output(ListPhoneNumberOrdersResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postPhoneNumberOrders = os
  .route({
    method: 'POST',
    path: '/phone-number-orders',
    description:
      'Creates an order for phone numbers to be provisioned. For toll-free numbers, you cannot use the Amazon Chime Business Calling product type. For numbers outside the U.S., you must use the Amazon Chime SIP Media Application Dial-In product type.',
    successStatus: 201,
    successDescription: 'Success',
  })
  .input(
    type({
      ProductType: type(
        "'BusinessCalling' | 'VoiceConnector' | 'SipMediaApplicationDialIn'",
      ).describe('The phone number product type.'),
      E164PhoneNumbers: type(E164PhoneNumberSchema)
        .array()
        .describe('List of phone numbers, in E.164 format.'),
    }),
  )
  .output(CreatePhoneNumberOrderResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getPhoneNumberOrdersPhoneNumberOrderId = os
  .route({
    method: 'GET',
    path: '/phone-number-orders/{phoneNumberOrderId}',
    description:
      'Retrieves details for the specified phone number order, such as the order creation timestamp, phone numbers in E.164 format, product type, and order status.',
    successDescription: 'Success',
  })
  .input(
    type({
      phoneNumberOrderId: type('string').and(
        /[a-fA-F0-9]{8}(?:-[a-fA-F0-9]{4}){3}-[a-fA-F0-9]{12}/,
      ),
    }),
  )
  .output(GetPhoneNumberOrderResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
