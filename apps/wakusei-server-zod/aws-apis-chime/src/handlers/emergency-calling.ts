import { os } from '@orpc/server'
import * as z from 'zod'
import { ValidateE911AddressResponseSchema } from '../components'

export const postEmergencyCallingAddress = os
  .route({
    method: 'POST',
    path: '/emergency-calling/address',
    description:
      'Validates an address to be used for 911 calls made with Amazon Chime Voice Connectors. You can use validated addresses in a Presence Information Data Format Location Object file that you include in SIP requests. That helps ensure that addresses are routed to the appropriate Public Safety Answering Point.',
    successStatus: 202,
    successDescription: 'Success',
  })
  .input(
    z.object({
      AwsAccountId: z
        .string()
        .regex(/.*\S.*/)
        .meta({ description: 'The AWS account ID.' }),
      StreetNumber: z
        .string()
        .regex(/.*\S.*/)
        .meta({
          description: 'The address street number, such as <code>200</code> or <code>2121</code>.',
        }),
      StreetInfo: z
        .string()
        .regex(/.*\S.*/)
        .meta({ description: 'The address street information, such as <code>8th Avenue</code>.' }),
      City: z
        .string()
        .regex(/.*\S.*/)
        .meta({ description: 'The address city, such as <code>Portland</code>.' }),
      State: z
        .string()
        .regex(/.*\S.*/)
        .meta({ description: 'The address state, such as <code>ME</code>.' }),
      Country: z
        .string()
        .regex(/.*\S.*/)
        .meta({ description: 'The address country, such as <code>US</code>. ' }),
      PostalCode: z
        .string()
        .regex(/.*\S.*/)
        .meta({ description: 'The address postal code, such as <code>04352</code>.' }),
    }),
  )
  .output(ValidateE911AddressResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
