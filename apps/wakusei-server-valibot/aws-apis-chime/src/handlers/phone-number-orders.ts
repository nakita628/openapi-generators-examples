import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      'next-token': v.optional(v.string()),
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
      MaxResults: v.optional(v.string()),
      NextToken: v.optional(v.string()),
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
    v.object({
      phoneNumberOrderId: v.pipe(
        v.string(),
        v.regex(/[a-fA-F0-9]{8}(?:-[a-fA-F0-9]{4}){3}-[a-fA-F0-9]{12}/),
      ),
    }),
  )
  .output(GetPhoneNumberOrderResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
