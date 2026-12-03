import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'

const t = initTRPC.create()

export const ActionCheckIfPhoneNumberIsOptedOutRouter = t.router({
  getActionCheckIfPhoneNumberIsOptedOut: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          phoneNumber: Schema.String,
          Action: Schema.Literal('CheckIfPhoneNumberIsOptedOut'),
          Version: Schema.Literal('2010-03-31'),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionCheckIfPhoneNumberIsOptedOut: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Action: Schema.Literal('CheckIfPhoneNumberIsOptedOut'),
          Version: Schema.Literal('2010-03-31'),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
