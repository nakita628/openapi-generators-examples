import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'

const t = initTRPC.create()

export const identityRouter = t.router({
  postIdentityVerifyId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Address: Schema.optionalKey(
            Schema.Struct({
              addressLine1: Schema.optionalKey(Schema.String),
              addressLine2: Schema.optionalKey(Schema.String),
            }),
          ),
          Age: Schema.optionalKey(Schema.Number),
          Dob: Schema.optionalKey(Schema.String),
          Email: Schema.optionalKey(Schema.String),
          FirstName: Schema.optionalKey(Schema.String),
          LastName: Schema.optionalKey(Schema.String),
          MiddleName: Schema.optionalKey(Schema.String),
          PhoneNumber: Schema.optionalKey(Schema.String),
        }).annotate({
          jsonSchemaExamples: [
            {
              Address: { addressLine1: '', addressLine2: '' },
              Age: 0,
              Dob: '',
              Email: '',
              FirstName: '',
              LastName: '',
              MiddleName: '',
              PhoneNumber: '',
            },
          ],
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
