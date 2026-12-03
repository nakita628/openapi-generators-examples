import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { ValidateE911AddressResponseSchema } from '../components'

const t = initTRPC.create()

export const emergencyCallingRouter = t.router({
  postEmergencyCallingAddress: t.procedure
    .input(
      v.object({
        AwsAccountId: v.pipe(
          v.pipe(v.string(), v.regex(/.*\S.*/)),
          v.description('The AWS account ID.'),
        ),
        StreetNumber: v.pipe(
          v.pipe(v.string(), v.regex(/.*\S.*/)),
          v.description(
            'The address street number, such as <code>200</code> or <code>2121</code>.',
          ),
        ),
        StreetInfo: v.pipe(
          v.pipe(v.string(), v.regex(/.*\S.*/)),
          v.description('The address street information, such as <code>8th Avenue</code>.'),
        ),
        City: v.pipe(
          v.pipe(v.string(), v.regex(/.*\S.*/)),
          v.description('The address city, such as <code>Portland</code>.'),
        ),
        State: v.pipe(
          v.pipe(v.string(), v.regex(/.*\S.*/)),
          v.description('The address state, such as <code>ME</code>.'),
        ),
        Country: v.pipe(
          v.pipe(v.string(), v.regex(/.*\S.*/)),
          v.description('The address country, such as <code>US</code>. '),
        ),
        PostalCode: v.pipe(
          v.pipe(v.string(), v.regex(/.*\S.*/)),
          v.description('The address postal code, such as <code>04352</code>.'),
        ),
      }),
    )
    .output(ValidateE911AddressResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
