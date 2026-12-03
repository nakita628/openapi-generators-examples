import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'

const t = initTRPC.create()

export const ActionDeleteSMSSandboxPhoneNumberRouter = t.router({
  getActionDeleteSMSSandboxPhoneNumber: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          PhoneNumber: Schema.String.check(
            Schema.isPattern(/^(\+[0-9]{8,}|[0-9]{0,9})$/),
            Schema.makeFilter((input) => [...input].length <= 20, {
              expected: 'a string of at most 20 characters',
            }),
          ),
          Action: Schema.Literal('DeleteSMSSandboxPhoneNumber'),
          Version: Schema.Literal('2010-03-31'),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDeleteSMSSandboxPhoneNumber: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Action: Schema.Literal('DeleteSMSSandboxPhoneNumber'),
          Version: Schema.Literal('2010-03-31'),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
