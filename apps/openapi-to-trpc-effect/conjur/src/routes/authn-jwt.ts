import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { AccountNameSchema } from '../components'

const t = initTRPC.create()

export const authnJwtRouter = t.router({
  postAuthnJwtServiceIdAccountAuthenticate: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          account: AccountNameSchema,
          service_id: Schema.String.check(Schema.isPattern(/^[^ :]+$/)),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAuthnJwtServiceIdAccountIdAuthenticate: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          account: AccountNameSchema,
          id: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
          ).annotate({
            description: 'Represents the user/host identity',
            jsonSchemaExamples: ['SomeUserID'],
          }),
          service_id: Schema.String.check(Schema.isPattern(/^[^ :]+$/)),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
