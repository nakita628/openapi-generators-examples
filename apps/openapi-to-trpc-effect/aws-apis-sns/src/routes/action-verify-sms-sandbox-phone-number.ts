import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'

const t = initTRPC.create()

export const ActionVerifySMSSandboxPhoneNumberRouter = t.router({
  getActionVerifySMSSandboxPhoneNumber: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          PhoneNumber: Schema.String.check(
            Schema.isPattern(/^(\+[0-9]{8,}|[0-9]{0,9})$/),
            Schema.makeFilter((input) => [...input].length <= 20, {
              expected: 'a string of at most 20 characters',
            }),
          ),
          OneTimePassword: Schema.String.check(
            Schema.isPattern(/^[0-9]+$/),
            Schema.makeFilter((input) => [...input].length >= 5, {
              expected: 'a string of at least 5 characters',
            }),
            Schema.makeFilter((input) => [...input].length <= 8, {
              expected: 'a string of at most 8 characters',
            }),
          ).annotate({
            description:
              'String of Origination/Destination address including phone numbers and email addresses',
          }),
          Action: Schema.Literal('VerifySMSSandboxPhoneNumber'),
          Version: Schema.Literal('2010-03-31'),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionVerifySMSSandboxPhoneNumber: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Action: Schema.Literal('VerifySMSSandboxPhoneNumber'),
          Version: Schema.Literal('2010-03-31'),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
