import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { ValidateE911AddressResponseSchema } from '../components'

const t = initTRPC.create()

export const emergencyCallingRouter = t.router({
  postEmergencyCallingAddress: t.procedure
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
            description:
              'The address street number, such as <code>200</code> or <code>2121</code>.',
          }),
        StreetInfo: z
          .string()
          .regex(/.*\S.*/)
          .meta({
            description: 'The address street information, such as <code>8th Avenue</code>.',
          }),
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
