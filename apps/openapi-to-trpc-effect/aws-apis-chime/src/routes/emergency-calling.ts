import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { ValidateE911AddressResponseSchema } from '../components'

const t = initTRPC.create()

export const emergencyCallingRouter = t.router({
  postEmergencyCallingAddress: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          AwsAccountId: Schema.String.check(Schema.isPattern(/.*\S.*/)).annotate({
            description: 'The AWS account ID.',
          }),
          StreetNumber: Schema.String.check(Schema.isPattern(/.*\S.*/)).annotate({
            description:
              'The address street number, such as <code>200</code> or <code>2121</code>.',
          }),
          StreetInfo: Schema.String.check(Schema.isPattern(/.*\S.*/)).annotate({
            description: 'The address street information, such as <code>8th Avenue</code>.',
          }),
          City: Schema.String.check(Schema.isPattern(/.*\S.*/)).annotate({
            description: 'The address city, such as <code>Portland</code>.',
          }),
          State: Schema.String.check(Schema.isPattern(/.*\S.*/)).annotate({
            description: 'The address state, such as <code>ME</code>.',
          }),
          Country: Schema.String.check(Schema.isPattern(/.*\S.*/)).annotate({
            description: 'The address country, such as <code>US</code>. ',
          }),
          PostalCode: Schema.String.check(Schema.isPattern(/.*\S.*/)).annotate({
            description: 'The address postal code, such as <code>04352</code>.',
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ValidateE911AddressResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
