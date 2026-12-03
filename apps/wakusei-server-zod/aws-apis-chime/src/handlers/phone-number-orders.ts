import { os } from '@orpc/server'
import * as z from 'zod'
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
    z.object({
      'next-token': z.string().exactOptional(),
      'max-results': z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(99),
        )
        .exactOptional(),
      MaxResults: z.string().exactOptional(),
      NextToken: z.string().exactOptional(),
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
    z.object({
      phoneNumberOrderId: z.string().regex(/[a-fA-F0-9]{8}(?:-[a-fA-F0-9]{4}){3}-[a-fA-F0-9]{12}/),
    }),
  )
  .output(GetPhoneNumberOrderResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
